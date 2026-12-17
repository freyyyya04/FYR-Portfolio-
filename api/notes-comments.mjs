import { randomBytes, randomUUID, createHash } from 'node:crypto';

const digest = value => createHash('sha256').update(value).digest('hex');
const text = value => typeof value === 'string' ? value.trim() : '';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const fail = (code, error) => res.status(code).json({ error });
  const cookie = req.headers.cookie?.match(/(?:^|; *)__Host-fyr=([a-f0-9]{64})(?:;|$)/)?.[1];
  const secret = cookie || randomBytes(32).toString('hex');
  const owner = digest(secret);
  try {
    if (req.method === 'GET') {
      const rows = await readComments();
      return res.json({ comments: rows.map(row => ({
        id: row.id, nickname: row.nickname, message: row.message, own: row.owner === owner
      })) });
    }
    if (!['POST', 'DELETE'].includes(req.method)) return fail(405, '不支持此请求');
    if (req.headers.origin !== 'https://' + req.headers.host ||
        req.headers['content-type']?.split(';')[0] !== 'application/json') return fail(403, '请求来源无效');
    const body = req.body || {};
    if (req.method === 'DELETE') {
      if (!cookie || !/^[0-9a-f-]{36}$/.test(body.id)) return fail(403, '无法删除');
      if (!await removeComment(body.id, owner)) return fail(404, '无法删除');
      return res.json({ ok: true });
    }
    const nickname = text(body.nickname);
    const message = text(body.message);
    if (body.website || !message || message.length > 500 || nickname.length > 28)
      return fail(400, '请检查昵称和留言长度。');
    const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress;
    const id = randomUUID();
    if (!await publish({ id, owner, nickname, message }, ip))
      return fail(429, '留言太频繁，请稍后再试。');
    res.setHeader('Set-Cookie', '__Host-fyr=' + secret + '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=31536000');
    return res.status(201).json({ id });
  } catch (err) {
    console.error('Notes storage error', err.name, err.code);
    return fail(503, '留言板暂时不可用，请稍后重试。');
  }
}

import postgres from 'postgres';
import { createHmac } from 'node:crypto';

let connection;
let ready;
async function database() {
  const url = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!url) throw new Error('Missing database');
  const sql = connection ||= postgres(url, {
    prepare: false, max: 2, idle_timeout: 15, connect_timeout: 8, ssl: 'require'
  });
  ready ||= sql.begin(async tx => {
    await tx`select pg_advisory_xact_lock(78773101)`;
    await tx`create schema if not exists fyr_private`;
    await tx`create table if not exists fyr_private.comments (
      id uuid primary key, owner text not null, nickname varchar(28) not null,
      message varchar(500) not null, created_at timestamptz not null default now()
    )`;
    await tx`create table if not exists fyr_private.throttle (
      token text primary key, posted timestamptz not null default now()
    )`;
    await tx`revoke all on schema fyr_private from public, anon, authenticated`;
  }).catch(err => { ready = null; throw err; });
  await ready;
  return sql;
}

async function readComments() {
  const sql = await database();
  return sql`select id, owner, nickname, message from fyr_private.comments
             order by created_at desc limit 100`;
}

async function removeComment(id, owner) {
  const sql = await database();
  const deleted = await sql`delete from fyr_private.comments
    where id::text = ${id} and owner = ${owner} returning id`;
  return deleted.length > 0;
}

async function publish({ id, owner, nickname, message }, ip) {
  const sql = await database();
  const token = createHmac('sha256', process.env.POSTGRES_URL || process.env.DATABASE_URL)
    .update(ip || 'unknown').digest('hex');
  return sql.begin(async tx => {
    await tx`delete from fyr_private.throttle where posted < now() - interval '1 minute'`;
    const accepted = await tx`insert into fyr_private.throttle (token) values (${token})
      on conflict (token) do update set posted = now()
      where throttle.posted < now() - interval '20 seconds' returning token`;
    if (!accepted.length) return false;
    await tx`insert into fyr_private.comments (id, owner, nickname, message)
      values (${id}, ${owner}, ${nickname}, ${message})`;
    return true;
  });
}
