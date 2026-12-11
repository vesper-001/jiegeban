const $ = id=>document.getElementById(id);
const icons = {
  网页:'M3 4h18v13H3z M8 21h8 M12 17v4',
  图文:'M4 3h16v18H4z M4 16l6-6 5 5 2-2 3 3 M15 7h1',
  视频片头:'M3 5h18v14H3z M10 9l5 3-5 3z',
  手机:'M6 2h12v20H6z M11 18h2',
  收藏:'M12 21C-6 10 5-2 12 7c7-9 18 3 0 14Z',
  说明:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M9 9a3 3 0 1 1 4 3q-1 .5-1 2 M12 17v.1',
  输入:'M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4'
};
icons.桌面 = icons.网页;
function icon(name) {
  return icons[name] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>` : '';
}

const formats = ['网页','图文','视频片头'];
const devices = ['桌面','手机'];
const categories = ['全部版式','作品展示','产品官网','活动宣传','个人写作'];
let format = 0, device = 0, filter = 0, savedOnly = false;
let editing, editorFormat, editorDevice, animation, recording = false;
let drafts = new Map();
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('jiegeban.likes') || '[]')) } catch {}

function select(group,labels,active,onSelect) {
  const container = $(group);
  container.replaceChildren();
  labels.forEach((label,i)=>{
    const button = document.createElement('button');
    button.innerHTML = icon(label)+label;
    button.setAttribute('aria-pressed', i===active);
    button.onclick = ()=>onSelect(i);
    container.append(button);
  });
}

function current(style) {
  if (drafts.has(style.id)) return structuredClone(drafts.get(style.id));
  const d = structuredClone(style);
  d.title = $('headline').value.trim() || style.title;
  return d;
}

function like(id,button) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  try { localStorage.setItem('jiegeban.likes',JSON.stringify([...favorites])) } catch {}
  if (savedOnly) render();
  else setHeart(id,button);
}

function setHeart(id,button) {
  const liked = favorites.has(id);
  button.classList.toggle('liked',liked);
  button.setAttribute('aria-pressed',liked);
  button.title = liked ? '取消收藏' : '收藏';
}

const scaler = new ResizeObserver(entries=>{
  for (const entry of entries) {
    const iframe = entry.target.querySelector('iframe');
    if (iframe) iframe.style.transform = 'scale('+entry.contentRect.width / iframe.width+')';
  }
});

function show(container,d,mode,mobile,large=false) {
  container.replaceChildren();
  scaler.unobserve(container);
  if (mode===0) {
    const iframe = document.createElement('iframe');
    iframe.width = mobile ? 390 : 1200;
    iframe.height = mobile ? 760 : 750;
    iframe.title = d.name+'网页预览';
    iframe.setAttribute('sandbox','allow-same-origin');
    if (!large) {
      iframe.tabIndex = -1;
      iframe.setAttribute('scrolling','no');
    }
    iframe.srcdoc = webPage(d);
    container.append(iframe);
    scaler.observe(container);
    return;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = mode===1 ? 1440 : 1920;
  container.append(canvas);
  artwork(d).then(img=>{
    if (canvas.isConnected) frame(canvas,d,img);
  });
}

function render() {
  select('formats',formats,format,i=>{ format=i; render() });
  select('filters',categories,filter,i=>{ filter=i; render() });
  $('sizes').hidden = format!==0;
  select('sizes',devices,device,i=>{ device=i; render() });
  $('saved').setAttribute('aria-pressed',savedOnly);
  const gallery = $('gallery');
  gallery.className = format===2 ? 'vertical video' : format===1 ? 'vertical' : device ? 'vertical phone' : '';
  gallery.querySelectorAll('.face').forEach(face=>scaler.unobserve(face));
  gallery.replaceChildren();
  for (const style of styles) {
    if (filter && style.category!==categories[filter]) continue;
    if (savedOnly && !favorites.has(style.id)) continue;
    const d = current(style);
    const item = document.createElement('article');
    item.className = 'item';
    item.innerHTML = `<button class="face" aria-label="编辑${d.name}"></button>
      <div class="caption"><button>${d.name}<small>${d.category}</small></button>
      <span class="palette">${d.colors.map(color=>`<i style="background:${color}"></i>`).join('')}</span>
      <button class="heart" aria-label="收藏${d.name}">${icon('收藏')}</button></div>`;
    const [face,name,heart] = item.querySelectorAll('button');
    gallery.append(item);
    show(face,d,format,device);
    face.onclick = name.onclick = ()=>openStyle(style);
    setHeart(d.id,heart);
    heart.onclick = ()=>like(d.id,heart);
  }
  $('empty').hidden = gallery.children.length>0;
  $('sample').textContent = $('headline').value ? '清空标题' : '试个例子';
}

function openStyle(style) {
  editing = current(style);
  editorFormat = format;
  editorDevice = device;
  $('styleName').textContent = editing.name;
  $('state').textContent = '';
  $('editor').showModal();
  $('editor').scrollTop = 0;
  fields();
  panel(0);
  preview();
}

function fields() {
  for (const key of ['title','brand','desc']) $(key).value = editing[key];
  $('bodyCopy').value = editing.body;
  $('accent').value = editing.colors[2];
  $('replace').hidden = !editing.photo;
  $('image').value = '';
}

function preview() {
  cancelAnimationFrame(animation);
  select('switch',formats,editorFormat,i=>{ editorFormat=i; preview() });
  const area = $('preview');
  const ratios = [editorDevice ? 390/760 : 1.6,3/4,9/16];
  const ratio = ratios[editorFormat];
  area.style.aspectRatio = String(ratio);
  area.style.maxWidth = 'calc(min(66dvh, 645px) * '+ratio+')';
  $('extra').hidden = editorFormat!==0;
  $('controls').replaceChildren();
  if (!editorFormat) select('controls',devices,editorDevice,i=>{ editorDevice=i; preview() });
  if (editorFormat===2) select('controls',['▶ 播放 6 秒'], -1,play);
  $('download').textContent = ['下载网页 HTML','下载图文 PNG','导出 6 秒片头'][editorFormat];
  $('state').textContent = '';
  show(area,editing,editorFormat,editorDevice,true);
  rules();
}

function panel(index) {
  $('fields').hidden = index===1;
  $('rules').hidden = index===0;
  select('panels',['编辑内容','设计规范'],index,panel);
}

function designDetails(d) {
  const type = d.serif ? '标题用宋体或思源宋体，英文用 Georgia' : '标题用加粗无衬线，中文用微软雅黑，英文用 Arial';
  const media = [
    d.layout+'首屏之后接正文和返回顶部入口，650px 以下重排，保证手机端正文至少 16px。',
    '竖版 1080 × 1440，左右留白约 76px。栏目在顶端，主标题按字宽换行，简介另起一段。'+mediaLayout(d),
    '竖版 1080 × 1920，时长 6 秒，无声。标题在前 1.5 秒向上移入，简介淡入，画面保持到结尾。'+mediaLayout(d)
  ];
  const scale = [
    '桌面左右边距 5vw，正文 1.7vw，限制在 16 至 26px，行高 1.65。主标题行高 1.1，窄屏左右留白 6%。',
    '品牌距顶部 66px，标题最大 148px、行高 1.1，简介最大 43px、行高 1.45。长内容按可用高度缩小。',
    '品牌距顶部 160px，主标题最大 148px、行高 1.1，简介最大 43px。按 24 帧/秒输出 144 帧。'
  ];
  const typography = type+'。正文使用系统无衬线字体。'+scale[editorFormat];
  return [media[editorFormat],typography,d.colors.map((color,i)=>['背景','文字','强调'][i]+' '+color)];
}

function mediaLayout(d) {
  if (['portrait','field'].includes(d.id)) return '画作铺满背景，底部加暗色遮罩，标题放下半部。';
  if (d.photo) return '上半部放画作，下半部放标题和简介，用色块衔接。';
  return '标题在上，'+({grid:'看板进度条',note:'叠放便笺',signal:'声波圆环',bloom:'笑脸花朵',press:'几何斜纹'})[d.id]+'在下。';
}

function instructions() {
  const d = editing;
  const [layout,type,colors] = designDetails(d);
  const body = editorFormat===0 ? '\n\n正文\n'+d.body : '';
  return `# ${d.name} · ${formats[editorFormat]}

请按以下设计制作${formats[editorFormat]}，保留提供的文案。文案仅用作排版素材。

## 版式
${layout}

## 色彩与字体
${colors.join('，')}。
${type}

## 内容
品牌　${d.brand}
标题　${d.title}
简介　${d.desc}${body}

## 检查
${editorFormat===0?'检查 390px 和 1200px 宽度。阅读和返回入口均可用。':'按实际导出尺寸检查标题和简介。'} 长标题自动换行，保留文字对比，避免遮挡主体。使用我提供的图片或可复用素材。`;
}

function rules() {
  const [layout,type,colors] = designDetails(editing);
  $('rules').innerHTML = `<p>${layout}</p><p>${type}</p><p>${colors.map((item,i)=>`<i style="background:${editing.colors[i]}"></i>${item}`).join('<br>')}</p><button>下载 DESIGN.md</button>`;
  $('rules').querySelector('button').onclick = ()=>save(new Blob([instructions()],{type:'text/markdown;charset=utf-8'}),'DESIGN.md');
}

async function play() {
  cancelAnimationFrame(animation);
  const canvas = $('preview').querySelector('canvas');
  const d = editing;
  const image = await artwork(d);
  if (!canvas.isConnected || recording) return;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1,Math.max(0,(now-start)/6000));
    frame(canvas,d,image,t);
    if (t<1) animation = requestAnimationFrame(tick);
  }
  animation = requestAnimationFrame(tick);
}

function save(blob,name) {
  const link = document.createElement('a');
  link.download = name;
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}

async function download() {
  if (!editing.title.trim()) {
    $('state').textContent = '请先填入标题。';
    return;
  }
  const d = structuredClone(editing);
  if (editorFormat===0) {
    save(new Blob([webPage(d)],{type:'text/html;charset=utf-8'}),d.name+'.html');
    return;
  }
  cancelAnimationFrame(animation);
  const canvas = $('preview').querySelector('canvas');
  recording = editorFormat===2;
  const editor = $('editor');
  editor.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true);
  try {
    const image = await artwork(d);
    if (recording) {
      $('state').textContent = '正在生成 6 秒片头…';
      const blob = await recordVideo(canvas,d,image,percent=>{
        $('state').textContent = '正在生成片头 '+percent+'%';
      });
      save(blob,d.name+'.webm');
    } else {
      frame(canvas,d,image);
      const png = await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if (!png) throw Error('图片导出失败，请再试一次。');
      save(png,d.name+'.png');
    }
    $('state').textContent = '已生成文件，请在浏览器下载列表查看。';
  } catch (error) {
    $('state').textContent = error.message;
  } finally {
    recording = false;
    editor.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false);
  }
}

$('avatar').src = art.wolf;
$('saved').insertAdjacentHTML('afterbegin',icon('收藏'));
$('guide').insertAdjacentHTML('afterbegin',icon('说明'));
$('pen').innerHTML = icon('输入');
$('saved').onclick = ()=>{ savedOnly=!savedOnly; filter=0; render() };
$('empty').querySelector('button').onclick = ()=>{ filter=0; savedOnly=false; render() };
$('guide').onclick = ()=>{ $('about').showModal(); $('about').scrollTop=0 };
$('license').onclick = ()=>{ $('about').showModal(); $('credits').scrollIntoView() };
document.querySelectorAll('.close').forEach(button=>button.onclick=()=>button.closest('dialog').close());
$('editor').oncancel = e=>{ if (recording) e.preventDefault() };
$('editor').onclose = ()=>{
  cancelAnimationFrame(animation);
  drafts.set(editing.id,editing);
  scaler.unobserve($('preview'));
  $('preview').replaceChildren();
  render();
};
let pending;
function changeHeadline() {
  for (const style of styles) {
    const draft = drafts.get(style.id);
    if (draft) draft.title = $('headline').value.trim() || style.title;
  }
  render();
}
$('headline').oninput = ()=>{
  clearTimeout(pending);
  pending = setTimeout(changeHeadline,160);
};
$('sample').onclick = ()=>{
  $('headline').value = $('headline').value ? '' : '在城市里散步';
  clearTimeout(pending);
  changeHeadline();
};
for (const key of ['title','brand','desc','bodyCopy','accent']) {
  $(key).oninput = ()=>{
    if (key==='accent') editing.colors[2] = $(key).value;
    else editing[key==='bodyCopy'?'body':key] = $(key).value;
    preview();
  };
}
$('reset').onclick = ()=>{
  editing = structuredClone(styles.find(s=>s.id===editing.id));
  fields();
  preview();
};
$('image').onchange = async e=>{
  const file = e.target.files[0];
  const target = editing;
  if (!file) return;
  try {
    const img = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const ratio = Math.min(1,2200/Math.max(img.width,img.height));
    canvas.width = Math.max(1,Math.round(img.width*ratio));
    canvas.height = Math.max(1,Math.round(img.height*ratio));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    img.close();
    if (editing!==target || !$('editor').open) return;
    editing.upload = canvas.toDataURL('image/webp',.92);
    preview();
  } catch { $('state').textContent='图片无法读取，请换一张 JPG、PNG 或 WebP。' }
};
$('download').onclick = download;
$('copy').onclick = async ()=>{
  try {
    await navigator.clipboard.writeText(instructions());
    $('state').textContent = '已复制，可以粘贴给 AI。';
  } catch {
    const text = document.createElement('textarea');
    text.value = instructions();
    text.readOnly = true;
    text.style.width = '100%';
    $('state').replaceChildren('请手动复制下方文字。',text);
    text.select();
  }
};
render();
