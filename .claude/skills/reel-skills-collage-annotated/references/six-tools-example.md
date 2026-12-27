# Contoh 12 detik: enam alat sekaligus (dari sesi HyperFrames milik user yang sama, Des 2026)

Untuk proyek BERIKUTNYA saja. Contoh ini berbasis HTML (GSAP + Rough Notation + WebGL), bukan kanvas kit ini. Pakai sebagai acuan perilaku; di pipeline kanvas, tulis padanannya (lihat texture-motion-notes.md).

Urutan: 0–4 s foto hidup (paralaks kedalaman, angin di rumput, kabut jauh) · 1 s judul per huruf · 4,2 s foto mengecil jadi polaroid · 5 s stiker cutout bernapas · 6–8 s anotasi tangan (highlight, circle, box, bracket) · 8 s ikon + rute tergambar · 9,8 s kapak berubah jadi kayu bakar · 10,4 s sobekan kertas jatuh dengan fisika.

## Pelajaran teknis
1. Satu timeline `gsap.timeline({paused:true})`; `window.seek(t)` memanggil `tl.seek(t,false)` supaya deterministik. Plugin dari `node_modules/gsap/dist/{SplitText,DrawSVGPlugin,MorphSVGPlugin,Physics2DPlugin}.min.js` + `gsap.registerPlugin(...)`.
2. Rough Notation memakai CSS animation: panggil `a.show()` saat t lewat waktu mulai, tangkap animasi baru lewat `document.getAnimations()`, lalu tiap frame `an.pause(); an.currentTime = (t - start) * 1000`.
3. Foto hidup WebGL harus dimuat lewat http (`python3 -m http.server`), bukan file:// (texImage2D cross-origin). Chromium headless: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`; canvas `preserveDrawingBuffer:true`.
4. game-icons memakai currentColor: set `fill`, `color` dan `style="color:..."` di `<g>`. Lisensi CC BY 3.0, WAJIB kredit "Ikon: game-icons.net (CC BY 3.0)". mdi/ph = MIT/Apache.
5. Jangan beri stroke-dasharray manual pada path yang dianimasikan DrawSVG.
6. Pergeseran kedalaman kecil (~1,2% lebar). Lebih besar = tepi tokoh melar. Di kit ini: hanya untuk latar, tidak untuk gambar karakter user.

## depth.py (~9 dtk CPU; butuh huggingface.co, us.aws.cdn.hf.co)
```python
import sys, numpy as np
from PIL import Image
from transformers import pipeline
pipe = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
im = Image.open(sys.argv[1]).convert("RGB")
d = np.array(pipe(im)["predicted_depth"].squeeze(), dtype=np.float32)   # besar = dekat
d = (d - d.min()) / (d.max() - d.min())
Image.fromarray((d * 255).astype(np.uint8)).resize(im.size, Image.BICUBIC).save(sys.argv[2])
```

## Fragment shader foto hidup (uniform img, dep, t)
```glsl
precision mediump float;varying vec2 uv;uniform sampler2D img,dep;uniform float t;
void main(){ float d=texture2D(dep,uv).r;
  vec2 off=vec2(sin(t*1.3),cos(t*0.9)*.6)*(d-.35)*0.012;
  float wind=smoothstep(.55,.95,uv.y)*sin(uv.x*40.+t*5.)*.0025*(1.-d*.5);
  vec3 c=texture2D(img,uv+off+vec2(wind,0.)).rgb;
  float fog=(1.-d)*(.18+.08*sin(uv.x*6.+t*.8));
  gl_FragColor=vec4(mix(c,vec3(.93,.9,.98),fog*.55),1.);}
```
Padanan kanvas 2D: iris latar jadi 4–6 pita kedalaman dari depth map, geser tiap pita sedikit menurut d (`layerP`), kabut dengan `hazeLayer` menurut 1−d.

## Iconify (sekali, menghasilkan icons.js)
```js
const s=require('@iconify-json/game-icons/icons.json');
const out={};for(const k of ['crown','crossed-axes','castle','pine-tree','log']){const i=s.icons[k];out[k]={body:i.body,w:i.width||s.width||512,h:i.height||s.height||512};}
require('fs').writeFileSync('icons.js','window.ICONS='+JSON.stringify(out));
```
Di kanvas: `new Path2D(d)` dari atribut d tiap path, skala viewBox → ukuran.

## Timeline GSAP (inti)
```js
gsap.registerPlugin(SplitText, DrawSVGPlugin, MorphSVGPlugin, Physics2DPlugin);
const tl=gsap.timeline({paused:true});
const split=new SplitText('#ptitle',{type:'chars'});
tl.from(split.chars,{y:-140,rotation:()=>gsap.utils.random(-30,30),opacity:0,duration:.7,ease:'back.out(2)',stagger:.035},1.0);
tl.to('#photo',{scale:.43,x:90,y:150,rotation:-4,boxShadow:'0 0 0 22px #fff, 0 30px 40px 10px #0006',duration:.9,ease:'power3.inOut'},4.2);
tl.from('#sticker',{y:-300,rotation:-25,scale:.2,opacity:0,duration:1.1,ease:'elastic.out(1,.45)'},5.0);
tl.from('#rpath',{drawSVG:0,duration:1.2,ease:'power1.inOut'},8.3);
tl.to(axePath,{morphSVG:logD,duration:1.0,ease:'power2.inOut'},9.8);
for(let k=0;k<14;k++) tl.to(scrap[k],{physics2D:{velocity:gsap.utils.random(250,520),angle:gsap.utils.random(60,120),gravity:900},rotation:gsap.utils.random(-360,360),duration:1.8,ease:'none'},10.4+k*0.05);
```
Catatan: `gsap.utils.random` dipanggil sekali saat timeline dibangun, jadi tetap deterministik selama halaman dimuat sekali. Di kanvas pakai `RS.rng(seed)`.

## Rough Notation yang bisa di-seek
```js
const notes=[[RoughNotation.annotate($('kg'),{type:'highlight',color:'#ffd34d',multiline:true,animationDuration:700,iterations:2}),6.2],
 [RoughNotation.annotate($('w1'),{type:'circle',color:'#c0262c',strokeWidth:3,padding:10,animationDuration:700}),6.8],
 [RoughNotation.annotate($('w2'),{type:'box',color:'#c0262c',strokeWidth:3,padding:6,animationDuration:600}),7.3],
 [RoughNotation.annotate($('notes'),{type:'bracket',brackets:['left'],color:'#2a1d3d',strokeWidth:3,padding:14,animationDuration:600}),7.8]];
const seen=new Set(), shownAt=new Map();
function rnSeek(t){ for(const n of notes){ const [a,start]=n;
    if(t>=start&&!n.shown){ a.show(); n.shown=true;
      for(const an of document.getAnimations()) if(!seen.has(an)){seen.add(an);shownAt.set(an,start);} } }
  for(const [an,start] of shownAt){ an.pause(); an.currentTime=Math.max(0,(t-start)*1000); } }
window.seek=function(t){ if(!ready) return false; tl.seek(t,false); drawGL(t); rnSeek(t); grain(Math.floor(Math.round(t*30)/4)); return true; };
```

## Render (Playwright per frame, lalu ffmpeg)
Buka halaman lewat http, tunggu `window.seek(0) === true`, lalu tiap frame `seek(i/30)` + screenshot, kemudian `ffmpeg -framerate 30 -i f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4`. 12 dtk ≈ 2 menit CPU.

Paket npm: gsap roughjs rough-notation @iconify-json/game-icons @iconify/utils @fontsource/caveat @fontsource/special-elite @fontsource/archivo-black. Font tulisan tangan/mesin tik hanya jika user setuju (aturan lama: serif saja).
