// 每套版式共用一份文案和色板，网页与画布分别排版。
const styles = [
  {
    id:'wave', name:'浮世绘卷', category:'作品展示', title:'浪之下', brand:'潮汐美术馆', tag:'TIDAL MUSEUM',
    desc:'从浪尖的一抹白，读懂木版画里的海。', body:'把视线从浪头移到画面深处。被海浪围住的那座小山，就是富士山。再回头看，浪花和山顶的积雪几乎用了同一种白。',
    colors:['#eee9db','#172e40','#c64932'], serif:true, photo:true,
    layout:'画作铺满左侧 63%，右侧留出纸面。五字以内的标题竖排，长标题横排。用一轮圆日平衡浪头。'
  },
  {
    id:'signal', name:'频率空间', category:'产品官网', title:'声场之外', brand:'Phase', tag:'SOUND LAB',
    desc:'戴上耳机，听一场从凌晨开始的城市漫游。', body:'收录清晨第一班渡轮、雨落在铁皮屋檐上的声音，还有末班车驶离站台后的十秒。每一段录音都保留了现场的距离感。',
    colors:['#090e12','#f2faf8','#75f4cc'],
    layout:'深色全屏。标题和胶囊入口靠左对齐，右侧用强调色线条叠出立体声波，保留暗部。'
  },
  {
    id:'bloom', name:'快乐印刷厂', category:'活动宣传', title:'周末放映会', brand:'小满俱乐部', tag:'WEEKEND CINEMA',
    desc:'带一把椅子，到草坪上看一场露天电影。', body:'日落时开始入场。你可以带上野餐垫、小椅子，还有一部想推荐给陌生人的电影。放映结束后，留下来聊聊喜欢的片段。',
    colors:['#e0ef86','#202817','#ff653a'],
    layout:'黄绿色纸面、厚黑标题与粗线圆角按钮。笑脸花朵向右出血，文字分行紧凑，保持左侧阅读区干净。'
  },
  {
    id:'iris', name:'花房来信', category:'个人写作', title:'五月的花房', brand:'花间通信', tag:'LETTERS IN BLOOM',
    desc:'关于植物、日常和窗台上的一小块春天。', body:'一朵鸢尾从展开到垂下，只用了几天。把花瓶往墙边挪了一点，早晨进来的光刚好能照亮那片卷起来的花瓣。',
    colors:['#f3ebdf','#3c3828','#915035'], serif:true, photo:true,
    layout:'暖色书页上居中排衬线刊名，细横线隔开刊头。下方是拱形花卉画框与短篇引言，窄屏改为上下排列。'
  },
  {
    id:'grid', name:'蓝图工具箱', category:'产品官网', title:'一起理清进度', brand:'Gridly', tag:'PROJECT PLANNER',
    desc:'把零散的待办放进同一张项目看板。', body:'把需要讨论的任务移到第一列，标上负责人和交付日。开会时只看有变化的卡片，需要帮助的同事可以直接补充说明。',
    colors:['#edf3ff','#172c50','#2955d6'],
    layout:'浅蓝方格衬底，居中标题和实色按钮。第二层露出白色应用窗口，侧栏、进度条和看板用同一组间距。'
  },
  {
    id:'press', name:'瑞士海报', category:'活动宣传', title:'字体在场', brand:'字形研究社', tag:'TYPE IN MOTION',
    desc:'一场关于字距、节奏与留白的展览。', body:'同一段话印在不同宽度的纸上，读起来会有多大差别？现场提供铅字、纸张和几组版心，欢迎亲手试印。',
    colors:['#f4f1ea','#171716','#e43b20'],
    layout:'用粗黑直线划分区域。上半部是超大紧排标题，下半部是强调色斜切几何条带，信息贴齐左边线。'
  },
  {
    id:'field', name:'旷野全景', category:'作品展示', title:'风吹过麦田', brand:'远处工作室', tag:'FIELD NOTES',
    desc:'沿着地平线，收集那些被风改变的形状。', body:'画面右侧的柏树向上生长，左边的麦子向一侧倾倒。顺着树梢抬头看，云也在沿着相同的方向卷动。',
    colors:['#283323','#fffdf0','#ffdf80'], serif:true, photo:true,
    layout:'横穿全屏的风景画，下方压一层深色遮罩。白色衬线大标题贴近左下角，右下角留出圆形阅读入口。'
  },
  {
    id:'note', name:'莓粉手记', category:'个人写作', title:'写给星期一', brand:'今日随笔', tag:'MONDAY LETTERS',
    desc:'每周一封短笺，记下这几天值得重读的句子。', body:'今天想留给下周一句话。写得卡住的时候，把椅子往旁边挪挪，想想坐在对面的人会先问什么。',
    colors:['#e2e3e6','#434247','#e63a7a'], serif:true,
    layout:'冷灰底与叠放的纸张。正文用炭灰，强调色只标记重点。便笺斜放，配斜体英文。'
  },
  {
    id:'portrait', name:'暗房肖像', category:'作品展示', title:'镜中之人', brand:'一面画廊', tag:'PORTRAIT SERIES',
    desc:'从一顶草帽开始，走近画家笔下的自己。', body:'画面里的眼神几乎与观看者平齐。把目光移到帽沿，短促的笔触顺着圆弧转向，落到背景里又变成了另一种方向。',
    colors:['#241d19','#f2e3c9','#e6ac66'], serif:true, photo:true,
    layout:'深褐色展墙配浅金小字。画框占右侧半幅，左边用一条短线拉开作品标题与说明的距离。'
  }
];

function escapeText(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

function contrastInk(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(pair=>{
    const channel = parseInt(pair,16)/255;
    return channel<=.04045 ? channel/12.92 : ((channel+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b > .179 ? '#000' : '#fff';
}

function webPage(d) {
  const [paper, ink, accent] = d.colors;
  const title = escapeText(d.title);
  const brand = escapeText(d.brand);
  const size = Math.min(d.id === 'press' ? 15 : 9.2, 42 / Math.min(7, Math.max(3, Array.from(d.title).length)));
  const image = d.photo ? (d.upload || art[d.id]) : motif(d.id, accent);
  const visual = image ? `<img class="visual" alt="" src="${image}">` : '';
  const board = `<div class="board" aria-label="项目看板示意">
    <div><b>◈　${brand}</b><p>▤　工作空间</p><p>▣　项目看板</p><p>◷　日程安排</p></div>
    <section><b>本周项目</b><div class="columns">${['待安排','进行中','已完成'].map((s,i) =>
      `<div>${s}<article>${['收集设计参考','整理首页文案','确认产品原型'][i]}<i style="width:${30+i*32}%"></i></article><article>${['访谈提纲','测试移动端','更新图标'][i]}</article></div>`).join('')}</div></section>
  </div>`;
  const artBlock = d.id === 'grid' ? board : visual;
  const vertical = d.id === 'wave' && Array.from(d.title).length <= 5;
  const action = {wave:'看画导览',signal:'了解这张专辑',bloom:'活动详情',iris:'展开来信',grid:'看看怎么用',press:'展览介绍',field:'作品介绍',note:'读这封信',portrait:'作品介绍'}[d.id];
  const compact = Array.from(d.brand).length > 12;
  const longTitle = Array.from(d.title).length > 14;
  return `<!doctype html>
<!--
MIT License

Copyright (c) 2026 今日狂奔

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · ${brand}</title>
<style>
*{box-sizing:border-box;margin:0}
:root{--paper:${paper};--ink:${ink};--accent:${accent};--heading:${d.serif ? 'Georgia,"Songti SC",SimSun,serif' : 'Arial,"Microsoft YaHei",sans-serif'}}
body{background:var(--paper);color:var(--ink);font:clamp(16px,1.7vw,26px)/1.65 Arial,"Microsoft YaHei",sans-serif;overflow-wrap:anywhere}
main{position:relative;min-height:max(100svh,62.5vw);overflow:hidden;isolation:isolate}
header,footer{position:absolute;z-index:2;left:5%;right:5%;display:flex;justify-content:space-between;align-items:center;gap:12px}
header{top:5%;font-weight:700;font-size:clamp(16px,2.1vw,34px)}
header b{max-width:65%;line-height:1.25;font-size:${compact?'clamp(12px,1.3vw,20px)':'inherit'}}
header span,footer{font:600 clamp(10px,1.1vw,19px) Consolas,monospace;letter-spacing:.11em}
footer{bottom:6%}
.copy{position:relative;z-index:1;margin:0 5%;width:47%;padding:20vw 0 12vw}
h1{font:800 ${size}vw/1.1 var(--heading);letter-spacing:-.055em;text-wrap:balance;overflow-wrap:anywhere}
p{margin-top:2vw;max-width:36em;white-space:pre-line}
a{display:inline-block;color:inherit;text-decoration:none;border-bottom:1px solid;padding:0 0 .3em;margin-top:3vw;font-size:.86em;font-weight:600}
a:hover{text-decoration:underline}
.visual{position:absolute;object-fit:cover;right:0;top:0;width:50%;height:100%;z-index:-1}
#more{max-width:780px;margin:auto;padding:10vh 6vw 16vh;line-height:2}
#more h2{font:700 clamp(30px,4vw,50px)/1.25 var(--heading)}
#more p{margin:1.5em 0}
.wave .visual{left:0;width:63%;object-position:40% center}
.wave header{left:67%;right:4%;padding-bottom:1.2vw;border-bottom:1px solid}
.wave header span{display:none}
.wave header b{max-width:100%}
.wave .copy{margin-left:67%;width:29%;padding:14vw 0 6vw}
.wave .copy:before{content:'';background:var(--accent);width:10vw;aspect-ratio:1;position:absolute;right:0;top:12vw;border-radius:50%;z-index:-1}
.wave h1{font-size:${vertical?(Array.from(d.title).length===5?'6.2vw':'8.3vw'):Math.min(size,4.7)+'vw'};writing-mode:${vertical?'vertical-rl':'horizontal-tb'};letter-spacing:.05em}
.wave .copy:before{opacity:${vertical?1:.27}}
.wave p{font-size:.88em;max-width:15em}
.wave footer,.press footer,.grid footer,.iris footer{display:none}
.signal .visual{width:72%;right:-12%;object-fit:contain}
.signal .copy{padding-top:21vw}
.signal h1{font-weight:600;letter-spacing:-.07em}
.signal p{color:#bdc9cc}
.signal header b:before,.grid header b:before{content:'◩';margin-right:.5em;color:var(--accent)}
.signal a,.grid a,.bloom a{border:0;border-radius:40px;padding:.8em 1.7em;background:var(--accent);color:#101412}
.bloom header,.press header,.iris header{border-bottom:2px solid;padding-bottom:1vw}
.bloom .visual{width:55%;right:-5%;object-fit:contain;top:5%}
.bloom h1{font-weight:1000;-webkit-text-stroke:.035em;transform:rotate(-3deg);font-size:${Math.min(10.5,size*1.25)}vw;max-width:4.6em}
.bloom a{border:2px solid;background:var(--paper);box-shadow:4px 4px var(--ink)}
.iris .visual{right:8%;top:19%;width:40%;height:76%;border-radius:50% 50% 2px 2px / 53% 53% 0 0}
.iris .copy{text-align:center;padding-top:23vw;width:43%}
.iris h1{font-weight:400;font-size:${size*.89}vw}
.iris a,.portrait a{color:var(--accent)}
.grid{background-image:linear-gradient(#3953960d 1px,transparent 1px),linear-gradient(90deg,#3953960d 1px,transparent 1px);background-size:3.8vw 3.8vw}
.grid .copy{width:85%;text-align:center;margin:auto;padding:12vw 0 0}
.grid h1{font-size:${Math.min(size,7.1)}vw}
.grid p{margin:1.2vw auto}
.grid a{background:var(--accent);color:${contrastInk(accent)};margin-top:1vw;border-radius:9px}
.signal a{color:${contrastInk(accent)}}
.board{width:78%;margin:4vw auto -7vw;display:grid;grid-template-columns:23% 1fr;border:1px solid #ced9f2;border-radius:1.2vw;background:white;box-shadow:0 2vw 5vw #233e8524;font-size:1.23vw;text-align:left;overflow:hidden}
.board>div,.board section{padding:2vw}
.board>div{background:#f7f9fc}
.columns{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2vw;margin-top:1vw}
.columns>div{background:#f1f4fa;padding:1vw}
article{border-radius:5px;background:white;padding:1vw;margin-top:1vw}
article i{display:block;height:.5vw;border-radius:1vw;background:var(--accent);margin-top:1vw}
.press .copy{width:90%;padding:12vw 0 3vw}
.press h1{font-weight:1000;-webkit-text-stroke:.025em}
.press p{display:inline-block;margin-right:6vw}
.press .visual{position:relative;display:block;width:100%;height:23vw;object-fit:cover}
.field .visual{width:100%;filter:brightness(.85)}
.field:before{content:'';position:absolute;inset:0;background:linear-gradient(#14211055,transparent 30%,#101907d9);z-index:0}
.field .copy{padding-top:33vw;width:85%}
.field h1{font-weight:400}
.field a{color:var(--accent)}
.field footer{left:auto}
.note .visual{width:53%;right:1%;object-fit:contain}
.note h1{display:inline;background:linear-gradient(transparent 75%,color-mix(in srgb,var(--accent) 38%,transparent) 75%)}
.portrait .visual{width:44%;height:77%;right:5%;top:16%;object-position:center 33%}
.portrait h1{font-weight:400}
.portrait p:before{content:'';display:block;width:4em;border-top:2px solid var(--accent);margin:2em 0}
@media(max-width:650px){
  main{min-height:100svh}
  header{top:24px}
  header span{font-size:9px;max-width:40%;text-align:right}
  footer{display:none}
  .copy,.wave .copy,.iris .copy,.grid .copy,.press .copy,.field .copy,.signal .copy{width:88%;margin:auto;padding:25vw 0 9vw;text-align:left}
  .copy h1,.wave h1,.bloom h1,.grid h1,.iris h1{writing-mode:horizontal-tb;font-size:clamp(30px,${longTitle?9:Math.min(14,size*1.58)}vw,70px);max-width:100%}
  .wave .copy:before{opacity:.28}
  .copy p,.wave p,.grid p{font-size:16px;max-width:100%;margin:5vw 0}
  .copy a{margin:1vw 0 3vw}
  .visual,.wave .visual,.signal .visual,.iris .visual,.bloom .visual,.portrait .visual,.note .visual{position:relative;width:100%;height:90vw;top:auto;right:auto;display:block}
  .wave header{left:6%}
  .wave .copy:before{top:19vw;width:17vw}
  .field .visual{position:absolute;inset:0;height:100%}
  .field .copy{padding-top:54vh}
  .iris .visual,.portrait .visual{margin:auto;width:88%;height:105vw}
  .grid .copy{text-align:center;padding-top:34vw}
  .board{width:94%;font-size:2.6vw;margin:4vw auto}
  .board p{font-size:2.3vw}
  .press .visual{height:75vw}
}
</style>
</head>
<body>
<main id="start" class="${d.id}">
  <header><b>${brand}</b><span>${d.tag}</span></header>
  <div class="copy"><h1>${title}</h1><p>${escapeText(d.desc)}</p><a href="#more">${action}　↘</a></div>
  ${artBlock}
  <footer><span></span><span>↓</span></footer>
</main>
<section id="more"><h2>${title}</h2><p>${escapeText(d.body)}</p><a href="#start">回到顶部 ↑</a></section>
</body>
</html>`;
}
