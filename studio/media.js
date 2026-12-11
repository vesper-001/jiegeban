const graphics = new Map();
const photos = new Map();

function motif(id, color) {
  if (id === 'grid') return '';
  const key = id + color;
  if (graphics.has(key)) return graphics.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1200;
  const c = canvas.getContext('2d');
  c.translate(600,600);
  c.fillStyle = c.strokeStyle = color;
  if (id === 'signal') {
    c.rotate(-.46);
    c.lineWidth = 1.8;
    for (let i=0; i<175; i++) {
      const t = i / 175 * Math.PI * 2;
      const radius = 323 + 35 * Math.sin(3*t);
      c.save();
      c.translate(radius * Math.cos(t), radius * .87 * Math.sin(t));
      c.rotate(t + Math.sin(t*2)*.89);
      c.globalAlpha = .48 + .45 * Math.cos(t*3);
      c.beginPath();
      c.ellipse(0,0,205,69 + 42*Math.cos(t*3),0,0,Math.PI*2);
      c.stroke();
      c.restore();
    }
  }
  if (id === 'bloom') {
    c.rotate(.22);
    c.strokeStyle = '#202817';
    c.lineWidth = 10;
    c.beginPath();
    for (let i=0;i<=720;i++) {
      const angle = i*Math.PI/360;
      const r = 460 + 95*Math.cos(10*angle);
      c.lineTo(r*Math.cos(angle),r*Math.sin(angle));
    }
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = c.strokeStyle;
    for (const x of [-87,87]) {
      c.beginPath();
      c.ellipse(x,-62,28,85,0,0,Math.PI*2);
      c.fill();
    }
    c.lineWidth = 17;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0,-35,215,.35,Math.PI-.35);
    c.stroke();
  }
  if (id === 'press') {
    c.transform(1,0,-.48,1,0,0);
    for (let x=-1000;x<1100;x+=147) c.fillRect(x,-600,95,1200);
  }
  if (id === 'note') {
    c.rotate(.16);
    c.fillRect(-407,-450,816,930);
    c.rotate(-.29);
    c.shadowColor = '#43384244';
    c.shadowBlur = 32;
    c.shadowOffsetY = 13;
    c.fillStyle = '#fffcf5';
    c.fillRect(-425,-425,790,900);
    c.shadowColor = 'transparent';
    c.strokeStyle = '#bbb8bc';
    c.lineWidth = 2;
    for (let i=-260;i<432;i+=77) {
      c.beginPath();
      c.moveTo(-370,i);
      c.lineTo(318,i);
      c.stroke();
    }
    c.fillStyle = '#434247';
    c.font = 'italic 114px Georgia';
    c.fillText('Dear',-330,-94);
    c.fillText('Monday,',-330,55);
    c.strokeStyle = color;
    c.lineWidth = 11;
    c.beginPath();
    c.moveTo(-329,120);
    c.quadraticCurveTo(-130,72,196,105);
    c.stroke();
    c.fillStyle = color+'99';
    c.fillRect(-173,-470,273,85);
  }
  const url = canvas.toDataURL('image/webp',.94);
  if (graphics.size>24) graphics.clear();
  graphics.set(key,url);
  return url;
}

async function artwork(d) {
  const source = d.photo ? (d.upload || art[d.id]) : motif(d.id,d.colors[2]);
  if (!source) return null;
  if (!photos.has(source)) {
    const image = new Image();
    image.src = source;
    if (photos.size>32) photos.clear();
    photos.set(source,image);
  }
  const image = photos.get(source);
  await image.decode();
  return image;
}

function cover(c,image,x,y,w,h,scale=1) {
  const ratio = Math.max(w/image.width,h/image.height)*scale;
  const sw = w/ratio, sh = h/ratio;
  c.drawImage(image,(image.width-sw)/2,(image.height-sh)/2,sw,sh,x,y,w,h);
}

// 按实际字宽折行，保证换上自己的标题后仍然落在安全区内。
function lines(c,text,width) {
  const rows = [''];
  for (const char of text) {
    const last = rows.length-1;
    if (char === '\n') rows.push('');
    else if (c.measureText(rows[last]+char).width > width) rows.push(char);
    else rows[last] += char;
  }
  return rows;
}

function paragraph(c,text,x,y,width,height,size,family,weight=400,leading=1.3) {
  let rows;
  do {
    c.font = weight+' '+size+'px '+family;
    rows = lines(c,text,width);
    if (rows.length*size*leading<=height) break;
    size -= 2;
  } while (size>12);
  rows.forEach((row,i)=>c.fillText(row,x,y+i*size*leading,width));
}

function frame(canvas,d,image,t=1) {
  const c = canvas.getContext('2d');
  const h = canvas.height;
  const [paper,ink,accent] = d.colors;
  const tall = h===1920;
  const inset = tall ? 160 : 66;
  const sans = 'Arial,"Microsoft YaHei",sans-serif';
  const serif = 'Georgia,"Songti SC",SimSun,serif';
  const progress = 1-Math.pow(1-Math.min(t*4,1),3);
  const zoom = tall ? 1 + .05*t : 1;
  c.save();
  c.textBaseline = 'top';
  c.fillStyle = paper;
  c.fillRect(0,0,1080,h);
  const full = ['field','portrait'].includes(d.id);
  const topPhoto = ['wave','iris'].includes(d.id);
  if (full) {
    cover(c,image,0,0,1080,h,zoom);
    const shade = c.createLinearGradient(0,0,0,h);
    shade.addColorStop(0,'#1012179c');
    shade.addColorStop(.35,'#10121718');
    shade.addColorStop(.72,'#101217ce');
    shade.addColorStop(1,'#101217f0');
    c.fillStyle = shade;
    c.fillRect(0,0,1080,h);
  } else if (topPhoto) {
    const left = d.id==='wave' ? 0 : 76;
    const y = inset+96, end = h*.58;
    c.save();
    if (left) {
      c.beginPath();
      c.roundRect(left,y,928,end-y,[450,450,0,0]);
      c.clip();
    }
    cover(c,image,left,y,1080-2*left,end-y,zoom);
    c.restore();
    c.fillStyle = accent;
    c.beginPath();
    c.arc(909,end,61,0,2*Math.PI);
    c.fill();
  } else if (d.id==='grid') {
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.roundRect(80,h*.51,920,h*.32,38);
    c.fill();
    for (let i=0;i<3;i++) {
      const y = h*(.55+i*.091);
      c.fillStyle = '#e6edf9';
      c.fillRect(144,y,785,48);
      c.fillStyle = accent;
      c.fillRect(144,y,(390+i*168)*progress,48);
    }
  } else {
    const side = d.id==='signal' ? 1120 : 896;
    c.save();
    c.translate(560,h*.705);
    if (d.id==='press') {
      c.beginPath();
      c.rect(-560,-h*.154,1080,h*.30);
      c.clip();
    } else {
      c.rotate((1-t)*-.34);
    }
    const dim = d.id==='press' ? 1470 : Math.min(side,h*.53);
    c.drawImage(image,-dim/2,-dim/2,dim,dim);
    c.restore();
  }
  c.fillStyle = ink;
  paragraph(c,d.brand,76,inset,650,62,38,sans,700);
  c.fillStyle = full ? ink : accent;
  c.fillRect(828,inset+11,172*progress,8);
  c.translate(0,(1-progress)*90);
  c.globalAlpha = .15 + progress*.85;
  c.fillStyle = ink;
  const lower = full || topPhoto;
  const y = lower ? h*.625 : inset+145;
  const titleHeight = lower ? h*.146 : h*.167;
  paragraph(c,d.title,71,y,930,titleHeight,148,d.serif?serif:sans,800,1.1);
  c.globalAlpha = Math.min(1,Math.max(0,(t-.1)*6));
  paragraph(c,d.desc,77,y+titleHeight+24,921,h*.135,43,sans,400,1.45);
  c.restore();
}


// 将一个短片写入单个 WebM Cluster。时间码单位为毫秒。
function webm(blocks, width, height, fps, duration) {
  function bytes(value, length) {
    const data = new Uint8Array(length);
    for (let i=length-1;i>=0;i--) {
      data[i] = value & 255;
      value >>>= 8;
    }
    return data;
  }
  function element(id, ...parts) {
    const body = new Blob(parts);
    const name = bytes(id,Math.ceil(id.toString(16).length/2));
    return new Blob([name,bytes(0x10000000+body.size,4),body]);
  }
  const number = (id,value)=>element(id,bytes(value,4));
  const header = element(0x1a45dfa3,
    number(0x4286,1),number(0x42f7,1),number(0x42f2,4),number(0x42f3,8),
    element(0x4282,'webm'),number(0x4287,4),number(0x4285,2));
  const ms = new DataView(new ArrayBuffer(8));
  ms.setFloat64(0,duration);
  const info = element(0x1549a966,number(0x2ad7b1,1000000),
    element(0x4489,ms.buffer),element(0x4d80,'Jiegeban'),element(0x5741,'Jiegeban'));
  const video = element(0xe0,number(0xb0,width),number(0xba,height));
  const track = element(0xae,number(0xd7,1),number(0x73c5,1),number(0x83,1),
    element(0x86,'V_VP8'),number(0x23e383,Math.round(1e9/fps)),video);
  const cluster = element(0x1f43b675,number(0xe7,0),...blocks.map(chunk=>{
    const data = new Uint8Array(chunk.byteLength);
    chunk.copyTo(data);
    const prefix = new Uint8Array([0x81,0,0,chunk.type==='key'?128:0]);
    new DataView(prefix.buffer).setInt16(1,Math.round(chunk.timestamp/1000));
    return element(0xa3,prefix,data);
  }));
  return new Blob([header,element(0x18538067,info,element(0x1654ae6b,track),cluster)],{type:'video/webm'});
}

async function recordVideo(canvas,d,image,onProgress) {
  const fps = 24;
  const count = fps*6;
  const {width,height} = canvas;
  const config = {codec:'vp8',width,height,bitrate:6000000,framerate:fps,latencyMode:'realtime'};
  if (!window.VideoEncoder || !(await VideoEncoder.isConfigSupported(config)).supported) {
    throw Error('当前环境不能编码 VP8。请用新版桌面 Chrome 或 Edge 打开本地文件或 HTTPS 页面。');
  }
  const chunks = [];
  let failure;
  const encoder = new VideoEncoder({
    output:chunk=>chunks.push(chunk),
    error:error=>{failure=error}
  });
  try {
    encoder.configure(config);
    for (let i=0;i<count;i++) {
      if (failure) throw failure;
      frame(canvas,d,image,i/(count-1));
      const picture = new VideoFrame(canvas,{timestamp:Math.round(i*1e6/fps)});
      try { encoder.encode(picture,{keyFrame:i%48===0}) }
      finally { picture.close() }
      if (encoder.encodeQueueSize>4 || i%12===11) {
        await encoder.flush();
        onProgress(Math.round((i+1)*100/count));
      }
    }
    await encoder.flush();
    if (chunks.length!==count) throw Error('编码帧数不足，请关闭其他视频任务后重试。');
    return webm(chunks,width,height,fps,6000);
  } finally {
    if (encoder.state!=='closed') encoder.close();
  }
}
