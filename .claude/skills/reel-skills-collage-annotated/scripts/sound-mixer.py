# mixer.py PROJ CUES SPEC OUT  — musik per bab + ambience per lokasi + SFX Freesound (rotasi, pitch, pan) + ducking + master -14 LUFS
import sys,json,subprocess,hashlib,numpy as np,importlib.util,os
P,CUES,SPEC,OUT=sys.argv[1:5]; SR=48000
sp=importlib.util.spec_from_file_location('spec',SPEC); spec=importlib.util.module_from_spec(sp); sp.loader.exec_module(spec)
A=os.environ.get('AUD') or os.path.dirname(os.path.abspath(SPEC))+'/aud'; MAN=json.load(open(A+'/manifest.json'))
J=json.loads(json.load(open(CUES))); D=J['d']; N=int(D*SR)+SR
ST={}; t=0
for i,b in zip(J['ids'],J['b']): ST[i]=(t,b); t+=b
W=json.load(open(P+'/ardi-words.json'))
def wt(line,w,n=0):
  m=[x for x in W if x['line']==line and x['word'].lower().strip('.,:;?!"()').startswith(w)]
  if len(m)<=n: raise SystemExit(f'MISS {line} {w}')
  return m[n]['start']
def dec(f,af='',maxs=None):
  cmd=['ffmpeg','-v','error','-i',f]+(['-t',str(maxs)] if maxs else [])+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
  a=np.frombuffer(subprocess.run(cmd,capture_output=True).stdout,dtype=np.float32).reshape(-1,2).copy(); return a
def h(s): return int(hashlib.md5(s.encode()).hexdigest()[:8],16)
used={}
def add(buf,x,t0,g=1.0,pan=0.0):
  i=int(t0*SR); 
  if i>=len(buf) or i+len(x)<=0: return
  if i<0: x=x[-i:]; i=0
  x=x[:len(buf)-i]; L=np.cos((pan+1)*np.pi/4)*np.sqrt(2); R=np.sin((pan+1)*np.pi/4)*np.sqrt(2)
  buf[i:i+len(x),0]+=x[:,0]*g*min(L,1.2); buf[i:i+len(x),1]+=x[:,1]*g*min(R,1.2)
cache={}
def sfx(kind,seed):
  L=MAN[kind]; k=used.get(kind,0); used[kind]=k+1; r=L[k%len(L)]
  semi=((h(f'{kind}{seed}{k}')%300)/100-1.5)*spec.PITCH.get(kind,1); rate=2**(semi/12)
  key=(r['file'],round(rate,3))
  if key not in cache:
    mx=spec.MAXLEN.get(kind,2.5)
    a=dec(r['file'],f'silenceremove=start_periods=1:start_threshold=-45dB,asetrate={int(SR*rate)},aresample={SR},afade=t=out:st={mx-0.3}:d=0.3',mx)
    if len(a)<480: a=dec(r['file'],f'asetrate={int(SR*rate)},aresample={SR},afade=t=out:st={mx-0.3}:d=0.3',mx)
    pk=np.abs(a).max() or 1; cache[key]=a/pk*0.5
  return cache[key],r
buf_s=np.zeros((N,2),np.float32); credits={}
for (line,w,kind,pan,db,*o) in spec.ACC:
  n=o[0] if o else 0; dt=o[1] if len(o)>1 else 0
  t0=(wt(line,w,n) if isinstance(w,str) else ST[w[0]][0]+w[1])+dt-0.04
  x,r=sfx(kind,f'{line}{w}'); credits[r['id']]=r; add(buf_s,x,t0,10**(db/20),pan)
# ---- ambience per beat ----
buf_a=np.zeros((N,2),np.float32)
def loop(kind,idx,dur):
  r=MAN[kind][idx%len(MAN[kind])]; credits[r['id']]=r; a=dec(r['file'],'loudnorm=I=-26:TP=-6')
  out=np.zeros((int(dur*SR)+1,2),np.float32); p=0; xf=int(1.0*SR)
  while p<len(out):
    seg=a[:len(out)-p].copy(); 
    if p>0: f=np.linspace(0,1,min(xf,len(seg)))[:,None]; seg[:len(f)]*=f
    out[p:p+len(seg)]+=seg; p+=len(a)-xf
  return out
runs=[]
for bid in J['ids']:
  k=spec.AMB.get(bid)
  if runs and runs[-1][0]==k: runs[-1][2]+=ST[bid][1]
  else: runs.append([k,ST[bid][0],ST[bid][1]])
for i,(k,t0,dur) in enumerate(runs):
  if not k: continue
  kind,db=k if isinstance(k,tuple) else (k,spec.AMBDB)
  x=loop(kind,i,dur+1.2); n=len(x); f=int(0.6*SR); x[:f]*=np.linspace(0,1,f)[:,None]; x[-f:]*=np.linspace(1,0,f)[:,None]
  add(buf_a,x,t0-0.6,10**(db/20))
for (bid,kind,db,dt) in getattr(spec,'AMBX',[]):
  t0,dur=ST[bid]; x=loop(kind,1,dur); f=int(0.5*SR); x[:f]*=np.linspace(0,1,f)[:,None]; x[-f:]*=np.linspace(1,0,f)[:,None]; add(buf_a,x,t0+dt,10**(db/20))
# ---- music per bab ----
buf_m=np.zeros((N,2),np.float32)
segs=spec.MUSIC(ST,D)
for i,(t0,t1,kind,idx,db) in enumerate(segs):
  r=MAN[kind][idx%len(MAN[kind])]; credits[r['id']]=r
  a=dec(r['file'],getattr(spec,'MUSICAF','loudnorm=I=-18:TP=-2')); dur=t1-t0+2.0; out=np.zeros((int(dur*SR),2),np.float32); p=0; xf=int(2*SR)
  off=int(spec.MOFF.get(kind,0)*SR); a=a[off:]
  while p<len(out):
    seg=a[:len(out)-p].copy()
    if p>0: f=np.linspace(0,1,min(xf,len(seg)))[:,None]; seg[:len(f)]*=f; out[p-xf:p]*=0
    out[p:p+len(seg)]+=seg; p+=len(a)-xf
  f=int(1.5*SR); out[:f]*=np.linspace(0,1,f)[:,None]; out[-f:]*=np.linspace(1,0,f)[:,None]
  add(buf_m,out,t0-0.75,10**(db/20))
# jeda sebelum kalimat kunci
gm=np.ones(N,np.float32)
for (line,pre,depth) in spec.DIPS:
  t1=min(x['start'] for x in W if x['line']==line); a0=int((t1-pre-0.4)*SR); a1=int((t1-pre)*SR); b1=int((t1+0.6)*SR)
  g=10**(-depth/20); gm[a0:a1]=np.minimum(gm[a0:a1],np.linspace(1,g,a1-a0)); gm[a1:int(t1*SR)]=np.minimum(gm[a1:int(t1*SR)],g); gm[int(t1*SR):b1]=np.minimum(gm[int(t1*SR):b1],np.linspace(g,1,b1-int(t1*SR)))
# ---- voice + ducking ----
v=dec(P+'/ardi.wav','loudnorm=I=-16:TP=-1.5'); v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N]
e=np.abs(v).mean(1); k=int(0.03*SR); e=np.convolve(e,np.ones(k)/k,'same')
env=np.zeros_like(e); a_,r_=1-np.exp(-1/(0.02*SR)),1-np.exp(-1/(0.35*SR)); s=0.0
# envelope satu kutub (vektor sederhana per blok)
blk=240; eb=e[:len(e)//blk*blk].reshape(-1,blk).max(1); envb=np.zeros_like(eb); s=0
for i,x in enumerate(eb): s=s+(x-s)*(0.5 if x>s else 0.03); envb[i]=s
env=np.repeat(envb,blk); env=np.pad(env,(0,N-len(env)),'edge')
duck=1-(1-10**(-spec.DUCK/20))*np.clip(env/0.02,0,1)
ad=(1-(1-10**(-getattr(spec,'AMBDUCK',3)/20))*np.clip(env/0.02,0,1))
mix=v+buf_m*(duck*gm)[:,None]*spec.MUSICG+buf_a*ad[:,None]+buf_s
for nm,b in [('bgm',buf_m*(duck*gm)[:,None]*spec.MUSICG),('amb',buf_a),('sfx',buf_s)]:
  b[:int(D*SR)].astype(np.float32).tofile(OUT+'.'+nm+'.f32')
mix=mix[:int(D*SR)].astype(np.float32)
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=mix.tobytes(),capture_output=True).stderr.decode()
I=float([l for l in r.split('\n') if l.strip().startswith('I:')][-1].split()[1]); gdb=-14-I
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={gdb:.2f}dB,alimiter=limit=0.84:attack=5:release=80:level=false,aresample=48000','-ar','48000',OUT],input=mix.tobytes())
json.dump(list(credits.values()),open(OUT+'.credits.json','w'),indent=1)
print('ok',D,len(spec.ACC),'acc',len(credits),'files')
