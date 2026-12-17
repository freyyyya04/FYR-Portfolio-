const $=s=>document.querySelector(s);
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==null)el.textContent=text;if(cls)el.className=cls;return el};
const form=$('#message-form'),msg=$('#message'),status=$('#message-status'),wall=$('#message-wall'),submit=$('#submit-message');

function showStatus(text){status.textContent=text}
msg.addEventListener('input',()=>$('#char-count').textContent=msg.value.length+' / 500');
async function renderPosts(){
 try{const r=await fetch('/notes-posts.json',{cache:'no-store'});if(!r.ok)throw Error();const posts=await r.json();if(!Array.isArray(posts)||!posts.length)return;const pwall=$('#post-wall');pwall.replaceChildren();$('#post-count').textContent=posts.length+' 篇';
 for(const post of posts){const b=make('button',null,'post-note');b.type='button';const tape=make('span',null,'tape');tape.setAttribute('aria-hidden','true');b.append(tape,make('p',post.date||'创作笔记','paper-label'),make('h3',post.title),make('p',post.excerpt||'阅读笔记'),make('span','FYR','signature'));b.addEventListener('click',()=>{const content=$('#post-content');content.replaceChildren();const title=make('h2',post.title);title.id='post-title';content.append(title);for(const part of post.paragraphs||[])content.append(make('p',typeof part==='string'?part:part.text,part.emphasis?'emphasis':undefined));content.append(make('span','—— FYR','signature'));$('#post-dialog').showModal()});pwall.append(b)}
 }catch{ /* An unpublished article remains visibly unpublished. */ }
}
$('#close-post').addEventListener('click',()=>$('#post-dialog').close());
async function readWall(){try{const r=await fetch('/api/notes-comments',{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();submit.disabled=false;wall.replaceChildren();if(!data.comments.length)wall.append(make('p','还没有留言。欢迎留下你的第一句话。','empty'));for(const c of data.comments){const n=make('article',null,'guest-note'),meta=make('div',null,'meta');meta.append(make('span',c.nickname||'访客'));if(c.own){const del=make('button','删除','delete');del.type='button';del.addEventListener('click',async()=>{if(!confirm('删除这条留言？'))return;try{const r=await fetch('/api/notes-comments',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:c.id})});if(!r.ok)throw Error();await readWall()}catch{showStatus('删除失败，请重试。')}});meta.append(del)}n.append(make('p',c.message),meta);wall.append(n)}submit.textContent='贴上留言'}
catch{submit.disabled=true;wall.replaceChildren(make('p','留言暂时无法加载，请稍后刷新。','empty'));showStatus('留言暂不可用，请稍后再试。')}}
form.addEventListener('submit',async e=>{e.preventDefault();const message=msg.value.trim();if(!message){showStatus('请先写下你的留言。');return}submit.disabled=true;showStatus('正在发布…');try{const r=await fetch('/api/notes-comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nickname:$('#nickname').value.trim(),website:$('#website').value,message})});const data=await r.json();if(!r.ok){showStatus(data.error||'发布失败，请稍后重试。');return}form.reset();$('#char-count').textContent='0 / 500';showStatus('留言已贴上。');await readWall()}catch{showStatus('发布失败，请稍后重试。')}finally{submit.disabled=false}});
renderPosts();readWall();
