"use strict";
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>[...root.querySelectorAll(q)];
const linkedWorks = [
 {
  "id": "az-dali",
  "cat": "video",
  "type": "博主内容 / 民宿生活方式",
  "title": "在大理两百多住到这样的民宿，人生不过如此！",
  "short": "活力少女阿珍 · 民宿体验",
  "series": "活力少女阿珍",
  "year": "2023 合作经历",
  "cover": "editorial",
  "headline": "DALI\nSTAY.",
  "theme": "dali",
  "symbol": "⌂",
  "role": "合作期间参与选题、拍摄、剪辑与发布；本条具体分工待确认",
  "description": "活力少女阿珍合作期间的内容作品。参与多账号选题策划、前期拍摄、视频剪辑与发布；主要负责民宿方向。合作期间新账号从 0 到 1 两周突破 6000 粉丝，多条内容播放量过万（为整体项目数据，并非本条视频数据）。",
  "source": "小红书 · 活力少女阿珍",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/8tPfAdrMQ91"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": true
 },
 {
  "id": "az-exercise",
  "cat": "video",
  "type": "博主内容 / 生活方式",
  "title": "老婆不想运动！绝不是她的错！！！",
  "short": "活力少女阿珍 · 生活话题",
  "series": "活力少女阿珍",
  "year": "2023 合作经历",
  "cover": "editorial",
  "headline": "MOVE\nOR NOT.",
  "theme": "move",
  "symbol": "ϟ",
  "role": "合作期间参与选题、拍摄、剪辑与发布；本条具体分工待确认",
  "description": "活力少女阿珍合作期间的内容作品。参与多账号选题策划、前期拍摄、视频剪辑与发布；主要负责民宿方向。合作期间新账号从 0 到 1 两周突破 6000 粉丝，多条内容播放量过万（为整体项目数据，并非本条视频数据）。",
  "source": "小红书 · 活力少女阿珍",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/48Vr6FseVf9"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "az-gift",
  "cat": "video",
  "type": "博主内容 / 创意生活",
  "title": "如何让礼物看起来贵？花小钱装大杯！过年必备",
  "short": "活力少女阿珍 · 礼物创意",
  "series": "活力少女阿珍",
  "year": "2023 合作经历",
  "cover": "editorial",
  "headline": "GIFT\nIN STYLE.",
  "theme": "gift",
  "symbol": "✦",
  "role": "合作期间参与选题、拍摄、剪辑与发布；本条具体分工待确认",
  "description": "活力少女阿珍合作期间的内容作品。参与多账号选题策划、前期拍摄、视频剪辑与发布；主要负责民宿方向。合作期间新账号从 0 到 1 两周突破 6000 粉丝，多条内容播放量过万（为整体项目数据，并非本条视频数据）。",
  "source": "小红书 · 活力少女阿珍",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/7IYmRLzlDMf"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "christmas",
  "cat": "video",
  "type": "博主内容 / 家居影像",
  "title": "我把2150/月的家改造成圣诞老人想来的地方",
  "short": "活力少女阿珍 · 家居改造",
  "series": "活力少女阿珍",
  "year": "2023 合作经历",
  "cover": "editorial",
  "headline": "A LITTLE\nCHRISTMAS.",
  "theme": "christmas",
  "symbol": "✳",
  "role": "合作期间参与选题、拍摄、剪辑与发布；本条具体分工待确认",
  "description": "活力少女阿珍合作期间的内容作品。参与多账号选题策划、前期拍摄、视频剪辑与发布；主要负责民宿方向。合作期间新账号从 0 到 1 两周突破 6000 粉丝，多条内容播放量过万（为整体项目数据，并非本条视频数据）。",
  "source": "小红书 · 活力少女阿珍",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/8evIn2Zb6K7"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": true
 },
 {
  "id": "sydney-fish",
  "cat": "video",
  "type": "其他剪辑 / 旅行影像",
  "title": "悉尼海钓收获巨型大马林鱼！这趟旅行值麻了",
  "short": "旅行短视频 · 视频剪辑",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "SYDNEY\nAT SEA.",
  "theme": "sea",
  "symbol": "≈",
  "role": "视频剪辑",
  "description": "旅行类短视频剪辑案例，主题为悉尼海钓体验。具体剪辑流程及更多画面以原发布视频为准。",
  "source": "小红书",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/1j0hwC5QRo9"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "ambitious-girl",
  "cat": "video",
  "type": "其他剪辑 / 口播内容",
  "title": "野心女孩“上桌”必听，不要停止学习！",
  "short": "成长话题 · 视频剪辑",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "KEEP\nLEARNING.",
  "theme": "learn",
  "symbol": "✳",
  "role": "视频剪辑",
  "description": "成长与学习主题的短视频剪辑案例，保留原发布入口。",
  "source": "小红书",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/97a86oUhAzZ"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "hongkong-guide",
  "cat": "video",
  "type": "其他剪辑 / 旅行攻略",
  "title": "第一次去香港旅行必看！超全攻略，无脑照抄！",
  "short": "旅行攻略 · 视频剪辑",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "HONG\nKONG.",
  "theme": "city",
  "symbol": "▥",
  "role": "视频剪辑",
  "description": "香港旅行攻略类短视频的剪辑案例，保留原发布入口。",
  "source": "小红书",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书原发布",
    "url": "https://xhslink.com/o/eHsGD32UKu"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "cash-trippy",
  "cat": "design",
  "type": "公众号 / 艺人视觉",
  "title": "Cash Trippy | OneOne 艺人类设计",
  "short": "艺人公众号内容设计",
  "series": "ONEONE / Cash Trippy",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "CASH\nTRIPPY.",
  "theme": "music",
  "symbol": "◎",
  "role": "公众号视觉设计",
  "description": "艺人工作室的公众号端设计案例，呈现艺人宣传内容的视觉表达与排版。原设计请查看公众号文章。",
  "source": "微信公众号 · ONEONE / Cash Trippy",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/ZRL3JdFI2GYDYm99midsrw"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "hiphop-party",
  "cat": "design",
  "type": "公众号 / 演出视觉",
  "title": "嘻哈派对 · 演出类设计",
  "short": "演出类公众号视觉",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "HIP HOP\nPARTY.",
  "theme": "party",
  "symbol": "✹",
  "role": "公众号视觉设计",
  "description": "嘻哈派对演出相关的公众号设计案例，原文章包含正式发布内容。",
  "source": "微信公众号",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/D-Pd00FHYYa7alEVIWKZEA"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "rabbit-coffee",
  "cat": "design",
  "type": "公众号 / 快消品牌",
  "title": "开启兔年好礼，有美味，更有年味",
  "short": "四只猫咖啡 · 节日营销视觉",
  "series": "四只猫咖啡",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "YEAR OF\nTHE RABBIT.",
  "theme": "coffee",
  "symbol": "✦",
  "role": "公众号内容设计",
  "description": "四只猫咖啡春节主题营销内容设计，体现品牌视觉在节庆传播中的应用。",
  "source": "微信公众号 · 四只猫咖啡",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/2CvIi5YwuvPaBZzYSxmUqA"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "restart-camp",
  "cat": "project",
  "type": "旅行产品 / 策划与设计",
  "title": "新年重启人生营 | 和一群人一起，向着旷野奔去",
  "short": "旅行产品策划与设计",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "RESET\n& ROAM.",
  "theme": "wild",
  "symbol": "△",
  "role": "旅行产品策划与设计",
  "description": "新年重启人生营旅行产品案例，参与产品策划与设计，原发布文章呈现招募内容。",
  "source": "微信公众号",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/onfKFMa3RfWDQVf7kNHBYw"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "coffee-festival",
  "cat": "project",
  "type": "在地活动 / 设计与执行",
  "title": "2022年首届中国·云南普洱高山咖啡采摘节",
  "short": "北归庄园 · 活动设计与执行",
  "series": "",
  "year": "2022",
  "cover": "editorial",
  "headline": "COFFEE\nHARVEST.",
  "theme": "harvest",
  "symbol": "◉",
  "role": "设计与执行",
  "description": "2022 年首届中国·云南普洱高山咖啡采摘节在北归庄园举办。本案例收录实际活动设计与执行经历。",
  "source": "微信公众号",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/vM7pYLK3O8ZxQeg3ocL9PQ"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "tech-meaning",
  "cat": "design",
  "type": "公众号 / 科技产品",
  "title": "是你，赋予今日的意义",
  "short": "科技类产品设计",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "MEANING\nOF TODAY.",
  "theme": "tech",
  "symbol": "✳",
  "role": "科技类产品设计",
  "description": "科技类产品的公众号端设计案例，保留原发布文章作为作品参考。",
  "source": "微信公众号",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/WlDiZT81hQN8d7KnkP0Hgw"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "xiangye-dali",
  "cat": "project",
  "type": "旅行产品 / 策划与设计",
  "title": "大理好在 × 向野Lab｜六天五夜！来大理和我们体验数字游民的旷野人生！",
  "short": "向野Lab · 数字游民旅行产品",
  "series": "向野Lab",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "SIX DAYS\nIN DALI.",
  "theme": "nomad",
  "symbol": "✳",
  "role": "策划与设计",
  "description": "与大理好在合作的六天五夜数字游民旅行产品，参与策划与设计。保留原招募文章作为实际项目案例。",
  "source": "微信公众号 · 向野Lab",
  "platform": "微信公众号",
  "links": [
   {
    "label": "阅读公众号原文",
    "url": "https://mp.weixin.qq.com/s/2edPuDQ2gAInQqouuf5uJA"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 },
 {
  "id": "travel-operation",
  "cat": "account",
  "type": "新媒体 / 旅行产品代运营",
  "title": "旅行产品 · 小红书代运营",
  "short": "账号运营与内容制作",
  "series": "",
  "year": "时间待确认",
  "cover": "editorial",
  "headline": "TRAVEL\nSTORIES.",
  "theme": "travel",
  "symbol": "⊕",
  "role": "旅行产品账号代运营",
  "description": "旅行产品方向的小红书代运营实践，原账号主页可作为内容运营参考；具体内容和数据待补充。",
  "source": "小红书",
  "platform": "小红书",
  "links": [
   {
    "label": "查看小红书账号主页",
    "url": "https://www.xiaohongshu.com/user/profile/60e6a959000000002002e551"
   }
  ],
  "note": "本页主题封面为作品集的索引视觉，非原视频截图或原文章设计。原内容请在发布平台查看。",
  "wide": false
 }
];
const works=[
 ...linkedWorks,
 {"id": "ziyang-media", "cat": "account", "type": "账号运营 / 社区新媒体", "title": "资阳国际数字游民社区", "short": "电子科大周涛教授团队 · 新媒体运营", "series": "资阳国际数字游民社区", "year": "2024.08 — 2025.08", "cover": "editorial", "headline": "ZIYANG.\nNOMADS.", "theme": "ziyang", "symbol": "✳", "role": "新媒体内容设计、拍摄剪辑、账号运营", "description": "参与资阳国际数字游民社区（电子科大周涛教授团队）的新媒体工作，涵盖小红书及微信公众号。通过视觉设计、内容文案、拍摄剪辑、发布与日常维护，呈现社区活动、生活方式与运营内容。下方原平台入口可查看实际发布内容。", "source": "小红书账号主页 / 微信公众号文章", "platform": "小红书 / 公众号", "links": [{"label": "小红书账号主页 1", "url": "https://www.xiaohongshu.com/user/profile/669dfd5500000000240235ee?xsec_token=YBb-xhNAwT3VpGwo3prmAPEGxwJFKl1pJ6liWB6mf4G0Q=&xsec_source=app_share"}, {"label": "小红书账号主页 2", "url": "https://www.xiaohongshu.com/user/profile/65421c4b00000000020123d2?xsec_token=YBD2BY8oRwfDY3WP84hFuU-OIy0Q3quBEC8R6YVQW0r2g=&xsec_source=app_share"}, {"label": "公众号代表文章", "url": "https://mp.weixin.qq.com/s/P19Dn-BLFB0JrI11ICsUCQ"}], "note": "封面为作品集主题视觉，非原账号截图。账号内包含团队合作内容，个人分工以说明为准。", "wide": false},
 {"id": "cohere-media", "cat": "account", "type": "账号运营 / 社区矩阵", "title": "Cohere 社区", "short": "杭州搭客厅公司 · 新媒体与矩阵号运营", "series": "Cohere 社区", "year": "2025–2026 社区项目", "cover": "editorial", "headline": "COHERE.\nTOGETHER.", "theme": "cohere", "symbol": "⊕", "role": "内容策划、视觉设计、视频剪辑、公众号及矩阵账号运营", "description": "参与 Cohere 社区（杭州搭客厅公司）新媒体运营与内容协作，涉及小红书、微信公众号及不同地区社区的系列账号、矩阵号。工作包括内容统筹、文案编辑、视觉物料、拍摄剪辑及账号内容发布维护。小红书主页可进一步浏览相关系列账号和矩阵内容。", "source": "小红书主页（含相关矩阵） / 微信公众号文章", "platform": "小红书 / 公众号", "links": [{"label": "小红书主页 · 查看矩阵", "url": "https://www.xiaohongshu.com/user/profile/6a230a510000000001006c02?xsec_token=YBOXgaVlHUT9rAaGbwOGewdw5k9NYIp1YcvJgByHp24hQ=&xsec_source=app_share"}, {"label": "公众号代表文章", "url": "https://mp.weixin.qq.com/s/gWplKbzjVwMujW_shUo4xQ"}], "note": "封面为作品集主题视觉，非原账号截图。矩阵内容含团队合作成果，个人分工以说明为准。", "wide": false},
 {id:"two-bombs-culture",cat:"design",type:"视觉设计 / 文创产品",title:"两弹精神 · 文创系列",short:"文创视觉及礼盒产品设计",year:"时间待补充",images:["two-bombs-set","two-bombs-pen","two-bombs-bookmark-1","two-bombs-bookmark-2"],imageLabels:["文创礼盒整体效果图","笔具设计效果图","书签图形设计一","书签图形设计二"],gallery:"culture",wide:true,role:"文创视觉设计",tools:"视觉设计",description:"围绕两弹精神主题展开文创设计，通过红金色彩、主题图形与文字系统，将视觉元素延展至礼盒、笔记本、笔具及书签设计。展示整体效果图与产品细节。",source:"个人提供的文创项目原图"},
 {id:"dali-market-posters",cat:"design",type:"视觉设计 / 市集宣传海报",title:"大理床单厂 · 市集系列",short:"节日主题与周末市集宣传海报",year:"2024",images:["market-new-year","market-lantern","market-spring","market-qingming"],imageLabels:["新春市集 · 2.10–2.16","元宵市集 · 2.24–2.25（过程稿）","周末市集 · 3.30–3.31","清明节市集 · 4.5–4.7"],gallery:"market",wide:true,role:"市集宣传海报设计",tools:"视觉设计",description:"为大理床单厂艺术区的市集创作系列宣传海报，以不同节日和季节为视觉线索，在文字构成、图形语言与色彩氛围之间形成各期独立表达，兼顾活动时间、地点以及摊位类别等宣传信息。",source:"个人提供的海报原图"},


 {id:"commercial",cat:"video",secondaryCats:["project"],type:"企业 IP / 商业影像与账号内容",title:"深圳美好旅行",short:"企业 IP 内容 · 信息流剪辑 / 账号运营",year:"2025 — 至今",cover:"commercial",evidence:[{asset:"meihao-profile",caption:"合作账号：旅行霞陪你看世界 · 视频号资料"},{asset:"meihao-30day",caption:"近 30 天账号后台数据（2026.11.16–12.15）"},{asset:"meihao-video-list",caption:"账号视频列表及单条播放表现"}],en:"Commercial\nMotion.",sub:"IP / short-form video",wide:true,role:"部分脚本、信息流视频剪辑与账号内容合作",tools:"剪映 / 其他待补充",description:"参与深圳美好旅行等企业 IP 的账号内容制作，负责部分脚本撰写、信息流视频剪辑及后期制作。尝试将 AI 内容生成工具融入制作工作流。",note:"以上为用户提供的合作账号后台截图，指标为账号整体及示例视频表现，非个人剪辑的独立归因。成片原发布链接及单条具体分工待补充。"},
 {id:"practice",cat:"ai",type:"AI 影像练习",title:"我真的没有积分能再做了！！",short:"AI 影像练习 · 无声预演",year:"",poster:"/assets/practice.jpg",video:"/assets/practice.mp4",role:"画面生成、剪辑",source:"AI 生成画面",description:"这次练习，我想看看拿掉音乐之后，只靠画面里的橙色、光线和剪辑节奏，能不能让人感受到黄昏。",note:"无声预演版 · 所有画面由 AI 生成，由我剪辑。"},
 {id:"ai",cat:"ai",type:"AI 练习",title:"AI 练习",short:"所有画面由 AI 生成，剪辑与配乐由我完成。",year:"",poster:"/assets/still.jpg",video:"/assets/film.mp4",role:"剪辑、配乐",source:"AI 生成画面",description:"AI 影像是我目前主要探索的方向。这次练习里，我用橙色串起不同场景，尝试让镜头的切换跟着音乐的节奏走。",note:"点击播放器可观看有声短片。"},

 {"id": "photography", "title": "光落在脸上", "type": "人像摄影 · 光影练习", "short": "柔光、暗调与人物状态 · 5 张", "description": "从低调光下的面部与手部细节，到明亮、自然的室内肖像，尝试用不同光线、距离和构图表达人物状态。", "wide": true, "cat": "photo", "gallery": "photography", "year": "个人摄影 / 日常记录", "role": "个人拍摄", "source": "个人摄影原图", "images": ["photo-portrait-lace", "photo-portrait-shadow", "photo-portrait-white", "photo-classroom-smile", "photo-classroom-window"], "imageLabels": ["暖光中的白衣人像", "暗调人像", "明亮光线中的人像", "教室中的笑容", "窗边的肖像"], "photoCover": ["photo-portrait-lace", "photo-portrait-white", "photo-classroom-smile"], "note": "照片大多拍摄于 2021—2022 年，本小辑为后期按视觉氛围编排的个人记录，而非独立策划的摄影项目。点击任意照片可放大查看原始画幅。"},
 {"id": "photo-landscape", "title": "山水与留白", "type": "自然与旅行 · 空间感", "short": "蓝灰、雪白与山野青绿 · 3 张", "description": "从湖畔琴声、雪山中的人物，到青绿山间的村落，关注人与自然之间的尺度关系、安静和留白。", "wide": true, "cat": "photo", "gallery": "photography", "year": "个人摄影 / 日常记录", "role": "个人拍摄", "source": "个人摄影原图", "images": ["photo-snow-mountains", "photo-lake-violin", "photo-green-village"], "imageLabels": ["雪山与两个人的背影", "湖边的小提琴演奏者", "青绿色的山间村落"], "photoCover": ["photo-snow-mountains", "photo-lake-violin", "photo-green-village"], "note": "照片大多拍摄于 2021—2022 年，本小辑为后期按视觉氛围编排的个人记录，而非独立策划的摄影项目。点击任意照片可放大查看原始画幅。"},
 {"id": "photo-everyday", "title": "生活的纹理", "type": "日常纪实 · 街头观察", "short": "街坊、店铺与细节 · 4 张", "description": "街头交谈的老人、小店里的人、修表桌上的工具，以及围栏边玩耍的孩子。用日常的片段记录生活里的色彩、动作和人与环境的关系。", "cat": "photo", "gallery": "photography", "year": "个人摄影 / 日常记录", "role": "个人拍摄", "source": "个人摄影原图", "images": ["photo-street-elders", "photo-corner-shop", "photo-watch-repair", "photo-children-scooter"], "imageLabels": ["阳光下的街坊", "小店里的日常", "修表桌上的工具与手", "围栏边的孩子"], "photoCover": ["photo-street-elders", "photo-corner-shop", "photo-children-scooter"], "note": "照片大多拍摄于 2021—2022 年，本小辑为后期按视觉氛围编排的个人记录，而非独立策划的摄影项目。点击任意照片可放大查看原始画幅。"},
 {"id": "photo-blue", "title": "蓝调街巷", "type": "城市观察 · 冷色与结构", "short": "蓝色光线与街头气息 · 3 张", "description": "在城市的玻璃结构与暮色街头之间观察线条、明暗和冷暖的反差。城市在不同光线下呈现出截然不同的质感。", "cat": "photo", "gallery": "photography", "year": "个人摄影 / 日常记录", "role": "个人拍摄", "source": "个人摄影原图", "images": ["photo-urban-glass", "photo-blue-crossing", "photo-blue-street"], "imageLabels": ["玻璃穹顶与城市线条", "暮色中的街口", "蓝调街边小店"], "photoCover": ["photo-urban-glass", "photo-blue-crossing", "photo-blue-street"], "note": "照片大多拍摄于 2021—2022 年，本小辑为后期按视觉氛围编排的个人记录，而非独立策划的摄影项目。点击任意照片可放大查看原始画幅。"},
 {"id": "photo-light-sound", "title": "光与声音", "type": "氛围观察 · 空间与舞台", "short": "投影、乐器、红光与霓虹 · 5 张", "description": "从展览投影、窗前的鼓与调音台，到红色剪影和霓虹舞台，记录光线作用于空间和人物时产生的情绪与氛围。", "cat": "photo", "gallery": "photography", "year": "个人摄影 / 日常记录", "role": "个人拍摄", "source": "个人摄影原图", "images": ["photo-exhibition-flowers", "photo-window-drums", "photo-sound-mixer", "photo-stage-red", "photo-stage-neon"], "imageLabels": ["展览中投影与人物", "窗边的鼓与光", "黑白调音台", "红色舞台剪影", "霓虹光中的现场演出"], "photoCover": ["photo-stage-red", "photo-exhibition-flowers", "photo-stage-neon"], "note": "照片大多拍摄于 2021—2022 年，本小辑为后期按视觉氛围编排的个人记录，而非独立策划的摄影项目。点击任意照片可放大查看原始画幅。"},
 {id:"rose",cat:"design",type:"视觉设计 / 快消品牌",title:"金丝猴 · 玫瑰麦丽素",short:"包装设计、新品上市视觉",year:"2022",images:["rose","rose-poster"],role:"包装与海报设计",tools:"视觉设计",description:"金丝猴玫瑰麦丽素包装及新品上市相关视觉。原作品集记载部分上市海报已投入使用。选取包装主视觉与宣传海报，展示产品表达、色彩及画面组织。",source:"原作品集 P25、P9"},
 {id:"bread",cat:"design",type:"视觉设计 / 产品包装",title:"珍果时代 · 花漾面包",short:"产品包装与宣传海报",year:"2022",images:["bread","bread-poster"],role:"包装与相关宣传物料设计",tools:"视觉设计",description:"珍果时代花漾面包系列包装项目及宣传视觉。原作品集中的宣传海报已标注投入使用。海报组合页还包含另一品牌的视觉案例，保留原作品集展示方式。",source:"原作品集 P26、P10"},
 {id:"breakfast",cat:"design",type:"视觉设计 / 系列包装",title:"云味坊 · 早餐饼",short:"内袋包装设计延展",year:"2022",images:["breakfast"],role:"内袋包装视觉延展",tools:"视觉设计",description:"早餐饼系列内袋包装延展，通过有区分度的色彩和图形呈现不同产品。",source:"原作品集 P27"},
 {id:"yongyin",cat:"design",type:"视觉设计 / 品牌识别",title:"永银 · 品牌视觉提案",short:"标志与应用场景延展",year:"2022",images:["yongyin","logos"],role:"品牌标志与视觉设计",tools:"视觉设计",description:"品牌识别标志及视觉应用方案。第二张图为原作品集中其他标志作品的合集，作为相关视觉表达的补充。",source:"原作品集 P23、P22"},
 {id:"live",cat:"design",type:"电商 / 运营设计",title:"四只猫咖啡 · 直播间",short:"直播间主题视觉设计",year:"2023",images:["live"],role:"直播间主题视觉设计",tools:"视觉设计",description:"四只猫咖啡直播间主题设计的部分案例，面向电商运营场景进行商业视觉表达。",source:"原作品集 P19"},
 {id:"home",cat:"design",type:"视觉设计 / 内容排版",title:"莫语家具 · 公众号",short:"家居品牌内容视觉",year:"2023",images:["home"],role:"公众号视觉设计",tools:"视觉设计",description:"家居品牌微信公众号视觉设计，展示产品画面、文字层级与长内容版式。",source:"原作品集 P20"},
 {id:"guazi",cat:"design",type:"电商 / 商品视觉",title:"旺瓜 · 电商详情页",short:"商品详情页设计 · 已落地",year:"2022",images:["guazi"],role:"电商详情页设计",tools:"视觉设计",description:"旺瓜瓜子电商详情页设计，原作品集标注已投入使用。通过图形、色彩与版式表达品牌特色和产品信息。",source:"原作品集 P21"},
 {id:"myth",cat:"design",type:"插画 / 视觉叙事",title:"彝族传统神话故事",short:"系列插画创作",year:"作品集 2023",images:["myth"],role:"系列插画创作",tools:"视觉设计",description:"基于彝族传统神话故事的系列插画创作，呈现人物、场景及文化叙事的视觉表达。",source:"原作品集 P15"},
 {id:"posters",cat:"design",type:"海报 / 字体与排版",title:"书店宣传 · 彝州印象",short:"海报与文字视觉练习",year:"2022",images:["posters"],role:"海报设计",tools:"视觉设计",description:"书店宣传视觉与彝州印象海报，呈现文字构成、版式和对比色表达。原作品集将部分海报标注为练习作品，因此本项目不宣称商业落地。",source:"原作品集 P5"},
 {id:"hump",cat:"design",type:"海报 / 视觉叙事",title:"驼峰路线 · 系列海报",short:"系列主视觉与空间构成",year:"2022",images:["hump","hump-single"],role:"系列海报设计",tools:"视觉设计",description:"围绕驼峰路线主题创作系列海报，以几何空间、航线意象和不同色彩组织系列画面。",source:"原作品集 P6"},
 {id:"durex",cat:"design",type:"海报 / 创意视觉",title:"杜蕾斯 · 安全宣传海报",short:"公益主题创意设计",year:"2022",images:["durex"],role:"海报设计",tools:"视觉设计",description:"安全宣传主题海报创作，以图形联想和字体表现主题。收录自原作品集，不额外宣称为品牌委托项目。",source:"原作品集 P8"},
 {id:"retro",cat:"design",type:"插画 / 视觉设计",title:"国潮嘻游 · 宣传插画",short:"插画创作与视觉应用",year:"2022",images:["retro"],role:"插画设计",tools:"视觉设计",description:"国潮嘻游主题宣传插画，结合人物、线描与唱片视觉形式，展现图形叙事及版面表达。",source:"原作品集 P12"},
 {id:"yi-costume",cat:"design",type:"插画 / 在地文化",title:"彝族服饰 · 人物插画",short:"人物造型与服饰表达",year:"2022",images:["yi-costume"],role:"人物插画设计",tools:"视觉设计",description:"彝族服饰主题人物系列插画，呈现不同服饰、人物造型和色彩氛围。",source:"原作品集 P13"},
 {id:"portrait-illustration",cat:"design",type:"插画 / 人物设计",title:"人物插画 · 造型实验",short:"人物角色与图形表达",year:"2023",images:["portrait-illustration"],role:"人物插画设计",tools:"视觉设计",description:"多组人物插画与角色造型练习，展示不同风格的图形表现。",source:"原作品集 P14"},
 {id:"ocbd",cat:"design",type:"品牌 / 宣传物料",title:"OCBD · 宣传折页",short:"品牌物料与信息排版 · 已落地",year:"2022",images:["ocbd"],role:"宣传折页设计",tools:"视觉设计",description:"品牌宣传折页设计，通过信息层级、版式及产品视觉组织品牌内容。原作品集标注已投入使用。",source:"原作品集 P17"},
 {id:"leftmo",cat:"design",type:"电商 / 视觉设计",title:"左茉 · 电商详情页",short:"商品视觉与详情页排版",year:"2022",images:["leftmo"],role:"电商详情页设计",tools:"视觉设计",description:"左茉电商详情页设计，以产品图、插图与信息模块组织商品的视觉内容。",source:"原作品集 P18"}
];
const labels={video:"影像剪辑",ai:"AI 练习",design:"视觉设计",project:"策划与运营",account:"策划与运营",photo:"摄影"};
let activeFilter="all",activeId=null,projectList=[];
const grid=$("#work-grid"), projectDialog=$("#project-dialog"), cvDialog=$("#cv-dialog");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const motifNames={dali:"dali",move:"move",gift:"gift",christmas:"christmas",sea:"sea",learn:"learn",city:"city",commercial:"commercial"};
function placeholder(w){
 const motif=w.cat==="video"&&motifNames[w.theme||w.cover];
 const isEditorial=w.cover==="editorial"||w.cover==="commercial";
 if(isEditorial){
  const theme=w.theme||"commercial", title=w.headline||w.en;
  const art=motif?'<div class="cover-art motif-art" aria-hidden="true"><span class="motif-halo"></span><img class="cover-motif" src="assets/motif-'+motif+'.webp" alt="" loading="lazy"></div>':'<div class="cover-art" aria-hidden="true"><div class="art-orbit"></div><div class="art-grid"></div><span>'+esc(w.symbol)+'</span></div>';
  return '<div class="index-cover theme-'+esc(theme)+(motif?' has-motif':'')+'">'+art+'<div class="index-copy"><div class="index-kicker">'+esc(w.platform||"企业 IP")+' / '+esc(w.series||labels[w.cat])+'</div><div class="index-title">'+esc(title).replaceAll("\n","<br>")+'</div></div><span class="index-caption">'+(w.links?(w.cat==="account"?"主题封面 · 原平台账号/文章":"主题封面 · 原发布链接"):w.evidence?"账号表现 · 数据截图":"主题封面 · 成片待补充")+'</span></div>';
 }
 return '<div class="placeholder cover-'+w.cover+'"><div class="cover-title">'+esc(w.en).replaceAll("\n","<br>")+'</div><div class="cover-sub">'+esc(w.sub)+'</div><span class="pending">' +(w.links?"原发布链接 · 暂无封面":"作品素材待补充") +'</span></div>';
}
const curated=["az-dali", "christmas", "az-exercise", "az-gift", "sydney-fish", "ambitious-girl", "hongkong-guide", "commercial", "ziyang-media", "cohere-media", "two-bombs-culture", "dali-market-posters", "hump", "cash-trippy", "hiphop-party", "rabbit-coffee", "tech-meaning", "bread", "retro", "restart-camp", "xiangye-dali", "coffee-festival", "travel-operation", "ai", "practice", "photography", "photo-landscape", "photo-everyday", "photo-blue", "photo-light-sound", "rose", "breakfast", "posters", "durex", "yongyin", "myth", "yi-costume", "portrait-illustration", "live", "home", "guazi", "ocbd", "leftmo"];
function filtered(){const list=curated.map(id=>works.find(w=>w.id===id)).filter(Boolean).concat(works.filter(w=>!curated.includes(w.id)));return activeFilter==="all"?list:list.filter(w=>w.cat===activeFilter||w.secondaryCats?.includes(activeFilter)||(activeFilter==="project"&&w.cat==="account"))}
function setFilter(value){activeFilter=value;$$(".filter").forEach(x=>{let active=x.dataset.filter===value;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});renderGrid()}
$$("[data-jump-filter]").forEach(b=>b.addEventListener("click",()=>{const go=()=>{setFilter(b.dataset.jumpFilter);$("#works").scrollIntoView({behavior:"instant"})};if(window.fyrTransition)window.fyrTransition(go);else go()}));
const studioWorks=curated.map(id=>works.find(w=>w.id===id)).filter(w=>w?.cat==="design"&&!["two-bombs-culture","dali-market-posters"].includes(w.id));
function studioPlate(w){
 const num=String(studioWorks.indexOf(w)+1).padStart(2,"0");
 const visual=w.images?'<img loading="lazy" src="/assets/'+w.images[0]+'.webp" alt="'+esc(w.title)+'">':'<b>'+esc(w.headline)+'</b>';
 return '<span class="plate"><span class="plate-header"><span>FYR　/　D'+num+'</span><span>'+esc(w.type.split(" / ").pop())+'</span></span><span class="plate-print">'+visual+'</span></span>';
}
const photoSets=works.filter(w=>w.cat==="photo");
function photoSheet(w){
 const number=String(photoSets.indexOf(w)+1).padStart(2,"0");
 const frames=w.photoCover.map(im=>'<img loading="lazy" src="/assets/'+im+'.webp" alt="'+esc(w.imageLabels[w.images.indexOf(im)])+'">').join("");
 return '<span class="plate"><span class="plate-header"><span>FYR　/　P'+number+'</span><span>摄影　·　'+w.images.length+' 张</span></span><span class="contact-print">'+frames+'</span></span>';
}
function renderGrid(){
 const list=filtered();$("#work-count").textContent=activeFilter==="photo"?list.length+" 组 / "+list.reduce((n,w)=>n+(w.images?.length||0),0)+" 张照片":list.length+" 项作品";
 $("#photo-intro").hidden=activeFilter!=="photo";grid.classList.toggle("photo-grid",activeFilter==="photo");
 grid.innerHTML=list.map((w,i)=>'<button class="work-card '+(studioWorks.includes(w)?"studio":w.photoCover?"contact-sheet":w.wide?"wide":"")+'" data-id="'+w.id+'" style="animation-delay:'+Math.min(i,6)*35+'ms" aria-label="查看 '+esc(w.title)+'"><div class="card-cover">'+(studioWorks.includes(w)?studioPlate(w):w.photoCover?photoSheet(w):w.gallery==="market"?'<div class="market-cover-strip">'+w.images.map((im,i)=>'<img loading="lazy" src="assets/'+im+'.webp" alt="'+esc(w.imageLabels[i])+'">').join("")+'</div>':w.poster?'<img loading="lazy" src="'+esc(w.poster)+'" alt="'+esc(w.title)+' 封面">':w.images?'<img loading="lazy" src="assets/'+w.images[0]+'.webp" alt="'+esc(w.title)+'">':placeholder(w))+'<span class="card-tag">'+(w.id==='commercial'?(activeFilter==='project'?'策划与运营':'影像剪辑 / 运营'):labels[w.cat])+'</span><span class="card-open" aria-hidden="true">'+(w.images?"＋":"›")+'</span></div><div class="card-info"><div><h3>'+esc(w.title)+'</h3><p>'+esc(w.short)+'</p>'+(w.links?'<span class="card-source">'+(w.cat==="account"?'查看原账号 / 文章':'含原发布链接')+'</span>':w.evidence?'<span class="card-source">查看账号数据</span>':'')+'</div></div></button>').join("");
}
$$(".filter").forEach(b=>b.addEventListener("click",()=>{setFilter(b.dataset.filter)}));
function openDialog(d){if(!d.open)d.showModal();document.body.classList.add("no-scroll")}
function closeDialog(d){if(d.open)d.close()}
$$("dialog").forEach(d=>{d.addEventListener("close",()=>{if(!$$("dialog").some(x=>x.open))document.body.classList.remove("no-scroll");d.querySelector("video")?.pause()});d.addEventListener("click",e=>{if(d.id!=="standby"&&e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog(d)}})});
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeDialog(b.closest("dialog"))));
function evidenceMarkup(w){
 return '<section class="case-evidence" aria-label="合作账号数据"><div class="evidence-heading"><h3>旅行霞陪你看世界</h3><span>视频号 · 合作账号表现</span></div><div class="evidence-meta">近30天（2026.11.16—12.15） · 截图记录</div><div class="case-stats"><div><strong>8.5万</strong><span>账号播放量</span></div><div><strong>1,616</strong><span>关注</span></div><div><strong>+651.62%</strong><span>关注指标变化</span></div></div><p class="evidence-note">单条示例播放量达 11.6 万；以上为合作账号后台数据，非个人剪辑独立贡献。</p><div class="detail-media evidence-gallery">'+w.evidence.map(item=>'<button data-zoom="assets/'+esc(item.asset)+'.webp" aria-label="放大 '+esc(item.caption)+'"><img src="assets/'+esc(item.asset)+'.webp" alt="'+esc(item.caption)+'"><span class="gallery-caption">'+esc(item.caption)+'</span></button>').join("")+'</div></section>';
}
function openProject(id,context){
 film.pause();projectDialog.querySelector("video")?.pause();
 const w=works.find(x=>x.id===id);if(!w)return;activeId=id;projectList=context||filtered();if(!projectList.some(x=>x.id===id))projectList=works;
 $("#project-content").classList.toggle("studio-detail",studioWorks.includes(w));
 $("#dialog-label").textContent=w.type;
 $("#project-content").innerHTML='<div class="project-title"><div><div class="tiny">'+esc(w.year)+'</div><h2>'+esc(w.title)+'</h2><p>'+esc(w.short)+'</p></div></div>'+
 (w.links?'<div class="source-callout"><p><strong>'+(w.cat==="account"?"查看原账号与文章":"观看完整作品")+'</strong><span>'+(w.cat==="account"?"点击下方原平台入口查看真实发布内容及相关账号。":"点击原发布链接，在原平台查看完整视频、文章或账号内容。")+'</span></p><div class="detail-actions source-actions">'+w.links.map(l=>'<a class="primary" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+'</a>').join("")+'</div></div>':w.evidence?'<p class="source-unavailable">原发布链接待补充 · 下方为合作账号数据及原始截图</p>':'')+
 (w.cat==="photo"?'<p class="photo-detail-description">'+esc(w.description)+'</p>':"")+
 (w.evidence?evidenceMarkup(w):w.video?'<video class="project-video" controls playsinline preload="metadata" src="'+esc(w.video)+'"'+(w.poster?' poster="'+esc(w.poster)+'"':'')+'></video>':w.images?'<div class="detail-media'+(w.gallery?" gallery-"+w.gallery:"")+'">'+w.images.map((s,i)=>'<button data-zoom="assets/'+s+'.webp" aria-label="放大 '+esc(w.imageLabels?.[i]||"作品图 "+(i+1))+'"><img src="assets/'+s+'.webp" alt="'+esc(w.imageLabels?.[i]||w.title+" 作品图 "+(i+1))+'">'+(w.imageLabels?'<span class="gallery-caption">'+esc(w.imageLabels[i])+'</span>':"")+'</button>').join("")+'</div>':'<div class="detail-thumb">'+(studioWorks.includes(w)?studioPlate(w):placeholder(w))+'</div>')+
 (w.cat==="photo"?"":
 '<div class="project-meta"><div><small>项目类型</small><strong>'+esc(w.type)+'</strong></div><div><small>个人职责</small><strong>'+esc(w.role)+'</strong></div><div><small>'+(w.source?'作品来源':'创作工具')+'</small><strong>'+esc(w.source||w.tools)+'</strong></div></div>'+
 '<p class="project-description">'+esc(w.description)+'</p>')+
 (w.note?'<p class="note">'+esc(w.note)+'</p>':'<p class="note">点击图片可放大浏览，保留原设计画面。</p>');
 const list=projectList;const idx=list.findIndex(x=>x.id===id);
 $("#project-prev").disabled=idx<=0;$("#project-next").disabled=idx>=list.length-1;
 openDialog(projectDialog);projectDialog.scrollTop=0;
}
function changeProject(delta){const list=projectList;const idx=list.findIndex(x=>x.id===activeId);if(list[idx+delta])openProject(list[idx+delta].id,list)}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openProject(b.dataset.id)});
$("#project-prev").addEventListener("click",()=>changeProject(-1));$("#project-next").addEventListener("click",()=>changeProject(1));
projectDialog.addEventListener("keydown",e=>{if(e.target.tagName==="VIDEO")return;if(e.key==="ArrowLeft"){e.preventDefault();changeProject(-1)}if(e.key==="ArrowRight"){e.preventDefault();changeProject(1)}});
$("#project-content").addEventListener("click",e=>{const b=e.target.closest("[data-zoom]");if(!b)return;const d=document.createElement("dialog");d.className="dialog zoom-dialog";d.innerHTML='<button class="close" aria-label="关闭放大图">×</button><img src="'+esc(b.dataset.zoom)+'" alt="作品放大图">';document.body.append(d);d.showModal();$(".close",d).addEventListener("click",()=>d.close());d.addEventListener("click",x=>{if(x.target===d)d.close()});d.addEventListener("close",()=>d.remove());});
// A cinematic, cyclic gallery behind the curved glass of the CRT.
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)"), pointerQuery=matchMedia("(hover: hover) and (pointer: fine)");
const film=$("#film"), stage=$("#hero-stage"), power=$("#tv-power"), startFilm=$("#start-film"), flash=$("#startup"), statusFilm=$("#status-film"), playLink=$("[data-reel]");
const gate=$("#standby");
if(!gate.open&&!location.hash&&performance.getEntriesByType("navigation")[0]?.type!=="back_forward")gate.showModal();
let on=false;
const heroArea=$(".hero"), aura=$(".aura"), resumeFilm=$("#resume-film");
function reveal(sound){
 gate.close();
 window.scrollTo({top:0,behavior:"instant"});
 if(sound)boot(true);
 flipHeading(openingTitle);
 if(!motionQuery.matches)heroArea.animate([{opacity:.1},{opacity:1}],{duration:480,easing:"ease-out"});
}
if(gate.open){
 const finishIntro=()=>{if(gate.open)reveal(true)};
 const tick=gate.querySelector(".dial i:last-child");
 tick.addEventListener("animationend",finishIntro,{once:true});
 setTimeout(finishIntro,motionQuery.matches?0:1550);
}
const music=$("#music");
function soundLabel(){
 const active=!film.muted&&film.volume>0;
 music.textContent=active?"关闭原声":"开启原声";
 music.setAttribute("aria-pressed",String(active));
}
film.volume=0.5;
film.muted=false;
film.onvolumechange=soundLabel;
soundLabel();
music.onclick=()=>{
 if(film.volume===0){film.volume=0.5;film.muted=false}
 else film.muted=!film.muted;
 soundLabel();
 if(!film.muted&&(!on||film.ended))boot();
};
gate.oncancel=e=>{e.preventDefault();reveal(false)};
function illuminate(e){
 if(motionQuery.matches)return;
 const box=heroArea.getBoundingClientRect();
 const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
 aura.style.transform="translate3d("+x*30+"%,"+y*38+"%,0) rotate("+x*24+"deg)";
}
heroArea.addEventListener("pointermove",illuminate);
heroArea.addEventListener("pointerdown",illuminate);
heroArea.addEventListener("pointerleave",()=>aura.style.transform="");
function state(label){statusFilm.textContent=label;power.setAttribute("aria-pressed",String(on));power.title=power.ariaLabel=on?"关闭电视":"打开电视"}
async function playFilm(autoplay=false){
 try{await film.play()}
 catch(err){
  if(!on||err.name==="AbortError")return;
  if(autoplay===true&&err.name==="NotAllowedError"&&!film.muted){
   film.muted=true;
   soundLabel();
   return playFilm();
  }
  state("请点击播放器播放");
 }
}
function boot(autoplay=false){
 if(on){if(film.paused)playFilm();else film.pause();return}
 on=true;state("加载中");startFilm.hidden=true;film.controls=true;
 if(!motionQuery.matches)flash.hidden=false;

 playFilm(autoplay);
}
flash.onanimationend=e=>{if(!e.pseudoElement)flash.hidden=true};
resumeFilm.onclick=playFilm;
power.onclick=()=>{if(!on)return boot();on=false;flash.hidden=true;resumeFilm.hidden=true;film.pause();film.currentTime=0;playLink.lastChild.textContent=" 播放 AI 练习";film.controls=false;startFilm.hidden=false;state("待机")};
startFilm.onclick=boot;
playLink.onclick=()=>{if(!on)stage.scrollIntoView({block:"center",behavior:"instant"});boot()};
film.onplay=()=>{resumeFilm.hidden=true};
film.onplaying=()=>{state("播放中");playLink.lastChild.textContent=" 暂停短片"};
film.onpause=()=>{flash.hidden=true;resumeFilm.hidden=!on||film.ended;if(on)state("已暂停");playLink.lastChild.textContent=on?" 继续播放":" 播放 AI 练习"};
film.onended=()=>{resumeFilm.hidden=true;state("播放结束");playLink.lastChild.textContent=" 重新播放"};
film.onerror=()=>state("视频加载失败");
state("待机");
const world=$("#hero-visual");
world.addEventListener("pointermove",e=>{
 if(!pointerQuery.matches||motionQuery.matches)return;
 const b=world.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
 stage.style.transform="translateZ("+(9-14*Math.abs(x))+ "px) rotateY("+(-2+x*5)+"deg) rotateX("+(1-y*4)+"deg)";
});
world.onpointerleave=()=>stage.style.transform="";
$$("[data-resume]").forEach(b=>b.onclick=()=>openDialog(cvDialog));
const printCv = $("#cv-sheet").cloneNode(true);
printCv.removeAttribute("id");
printCv.classList.add("cv-print");
document.body.append(printCv);
$("#print-cv").onclick=()=>window.print();
const navLinks=$$("nav a");if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle("current",a.hash==="#"+e.target.id))}})},{rootMargin:"-20% 0px -55% 0px"});["works","about","resume"].forEach(id=>observer.observe(document.getElementById(id)))}
renderGrid();

// Text-only hover: no cursor-following halo or modal glow.
let litTarget=null;
const textSelector="h1,h2,h3,h4,p,strong,small,time,label,li,a,button,.eyebrow,.tiny,.hero-note,.index-title,.index-kicker,.index-caption,.tool-line span,.skill-grid span,.monogram,.card-source,.gallery-caption,.evidence-meta";
document.addEventListener("pointermove",e=>{
 if(e.pointerType!=="mouse"||!pointerQuery.matches)return;
 let next=e.target.closest?.(textSelector);
 if(next?.matches(".work-card,.hero h1"))next=null;
 if(next!==litTarget){litTarget?.classList.remove("text-lit");next?.classList.add("text-lit");litTarget=next}
 const card=e.target.closest?.(".has-motif");
 if(card&&!motionQuery.matches){
  const r=card.getBoundingClientRect();
  card.style.setProperty("--motif-x",((e.clientX-r.left)/r.width-.5)*10+"px");
  card.style.setProperty("--motif-y",((e.clientY-r.top)/r.height-.5)*8+"px");
 }
},{passive:true});
function hidePointer(){litTarget?.classList.remove("text-lit");litTarget=null}
document.documentElement.addEventListener("pointerleave",hidePointer);
window.addEventListener("blur",hidePointer);
document.addEventListener("pointerout",e=>{
 const card=e.target.closest?.(".has-motif");
 if(card&&(!e.relatedTarget||!card.contains(e.relatedTarget))){card.style.removeProperty("--motif-x");card.style.removeProperty("--motif-y")}
});

// Whole-glyph rolling flip. Both faces contain an entire glyph; no half-glyph slices.
// Apply only to the three headings explicitly opted in via data-flip.
const flipTimers=new WeakMap(),stableFlipSlots=new WeakMap();
function flipHeading(el){
 if(!el||!el.hasAttribute("data-flip")||motionQuery.matches||flipTimers.has(el))return;
 const stable=el.matches(".hero h1");
 if(stable&&stableFlipSlots.has(el)){
   const entries=stableFlipSlots.get(el);
   el.classList.add("flip-active");
   flipTimers.set(el,setTimeout(()=>{el.classList.remove("flip-active");flipTimers.delete(el)},entries.duration));
   return;
 }
 const original=el.innerHTML, accessible=el.innerText.replace(/\s+/g," ").trim();
 const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
 while(walk.nextNode())nodes.push(walk.currentNode);
 const slots=[];
 for(const node of nodes){
  const raw=node.nodeValue;if(!raw||!raw.trim())continue;
  const fragment=document.createDocumentFragment();
  const parts=raw.match(/\s+|[A-Za-z0-9]+(?:[’'.-][A-Za-z0-9]+)*|[^]/gu)||[];
  for(const part of parts){
   if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));continue}
   const word=document.createElement("span");word.className=/^[A-Za-z0-9]/.test(part)?"flip-word":"flip-unit";
   for(const ch of Array.from(part)){
    const slot=document.createElement("span"),roll=document.createElement("span"),face=document.createElement("span"),next=document.createElement("span");
    slot.className="flip-slot";roll.className="flip-roll";face.className="flip-face";next.className="flip-next";
    face.textContent=ch;next.textContent=ch;next.setAttribute("aria-hidden","true");if(stable)slot.setAttribute("aria-hidden","true");
    roll.append(face,next);slot.append(roll);word.append(slot);slots.push(slot);
   }
   fragment.append(word);
  }
  node.replaceWith(fragment);
 }
 el.setAttribute("aria-label",accessible);
 // In the reference the full-character flip travels across the line right-to-left.
 const last=slots.length-1;
 let duration=680+Math.min(last,28)*25+80;
 if(stable){
   // Roll each row independently; no long delay across the line break and no DOM replacement.
   const top=slots.filter(slot=>slot.closest(".fyr-wordmark"));
   const bottom=slots.filter(slot=>!slot.closest(".fyr-wordmark"));
   [top,bottom].forEach((row,line)=>row.forEach((slot,i)=>slot.style.setProperty("--flip-delay",((row.length-1-i)*36+line*95)+"ms")));
   duration=780+Math.max((top.length-1)*36,(bottom.length-1)*36+95)+80;
   stableFlipSlots.set(el,{duration});
 }else slots.forEach((slot,i)=>slot.style.setProperty("--flip-delay",Math.min(last-i,28)*25+"ms"));
 void el.offsetWidth;
 el.classList.add("flip-active");
 const timer=setTimeout(()=>{el.classList.remove("flip-active");if(!stable){el.innerHTML=original;el.removeAttribute("aria-label")}flipTimers.delete(el)},duration);
 flipTimers.set(el,timer);
}
const flipHeadings=$$("[data-flip]");
const openingTitle=$(".hero h1[data-flip]");
flipHeadings.forEach(el=>el.addEventListener("mouseenter",()=>{if(pointerQuery.matches)flipHeading(el)}));
if(!motionQuery.matches){
 if(!gate.open)requestAnimationFrame(()=>flipHeading(openingTitle));
 const rest=flipHeadings.filter(el=>el!==openingTitle);
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){flipHeading(entry.target);observer.unobserve(entry.target)}}},{threshold:.35});
  rest.forEach(el=>observer.observe(el));
 }else rest.forEach(el=>flipHeading(el));
}
