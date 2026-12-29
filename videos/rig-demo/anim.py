import sys, subprocess, math, random
exec(open('/tmp/claude-0/s/333457067772/scratchpad/rig/rig.py').read())
FPS=30; DUR=11.0; N=int(FPS*DUR)
F=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf',int(30*K)); Fs=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',int(20*K))
clamp=lambda v,a=0,b=1:max(a,min(b,v)); seg=lambda t,a,b:clamp((t-a)/(b-a)); eo=lambda u:1-(1-u)**3; sm=lambda u:u*u*(3-2*u)
rng=random.Random(5); OFF={n:(rng.uniform(-1,1)*420,rng.uniform(-1,0.6)*300,rng.uniform(-1,1)*0.8) for n in R}
# paper bg
bg=Image.new('RGBA',(W,H),(244,236,216,255)); d=ImageDraw.Draw(bg)
for x in range(0,W,int(40*K)): d.line([(x,0),(x,H)],fill=(226,214,190,255),width=1)
for y in range(0,H,int(40*K)): d.line([(0,y),(W,y)],fill=(226,214,190,255),width=1)
noise=(np.random.RandomState(3).rand(H,W)*18).astype(np.uint8); nz=Image.fromarray(np.dstack([noise*0+120,noise*0+90,noise*0+60,noise]).astype(np.uint8)); bg.alpha_composite(nz)
def tag(cv,s,x,y,q,fill=(244,236,216),ink=(26,22,48),font=F,rot=-2):
  if q<=0: return
  tw,th=font.getbbox(s)[2:]; pad=int(14*K); im=Image.new('RGBA',(tw+2*pad,th+2*pad)); dd=ImageDraw.Draw(im); dd.rectangle([4,4,tw+2*pad-1,th+2*pad-1],fill=(0,0,0,60)); dd.rectangle([0,0,tw+2*pad-5,th+2*pad-5],fill=fill+(255,),outline=(26,22,48,255),width=3); dd.text((pad-2,pad-4),s,font=font,fill=ink+(255,))
  im=im.rotate(rot,expand=1,resample=Image.BICUBIC); a=np.array(im); a[:,:,3]=(a[:,:,3]*clamp(q*2)).astype(np.uint8); im=Image.fromarray(a); cv.alpha_composite(im,(int(x*K-im.width/2),int(y*K-im.height/2 + (1-eo(clamp(q)))*20*K)))
def glow(cv,x,y,r,col,a):
  g=Image.new('RGBA',(int(2*r*K),int(2*r*K))); gg=np.zeros((g.height,g.width,4),np.uint8); yy,xx=np.mgrid[0:g.height,0:g.width]; dd=np.sqrt((xx-g.width/2)**2+(yy-g.height/2)**2)/(r*K); al=np.clip(1-dd,0,1)**2*255*a
  gg[...,0],gg[...,1],gg[...,2],gg[...,3]=col[0],col[1],col[2],al.astype(np.uint8); cv.alpha_composite(Image.fromarray(gg),(int(x*K-g.width/2),int(y*K-g.height/2)))
BLINK=[2.9,5.6,9.3]; TALK=(3.4,6.0); CAST=(6.3,8.8)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','/tmp/claude-0/s/333457067772/scratchpad/rig/rig_v.mp4'],stdin=subprocess.PIPE)
for f in range(N):
  t=f/FPS; cv=bg.copy()
  asm=eo(seg(t,0.3,1.9)); bones=clamp(seg(t,0.2,0.6))*(1-seg(t,2.6,3.2))
  br=math.sin(t*2*math.pi*0.45)
  cast=sm(seg(t,CAST[0],CAST[0]+0.6))*(1-sm(seg(t,CAST[1]-0.5,CAST[1])))
  pose={'root':(470,440+br*3-cast*6),
    'torso':br*0.012,'head':math.sin(t*1.3)*0.045-cast*0.05,'hairB':-math.sin(t*1.3-0.5)*0.035,'hairF':-math.sin(t*1.3-0.4)*0.02,'crown':0,
    'capeB':math.sin(t*1.7)*0.03+cast*0.05,'coat':math.sin(t*1.7-0.3)*0.006,
    'uarmL':0.08+math.sin(t*1.4)*0.05+cast*2.5,'farmL':0.05+math.sin(t*1.4-0.4)*0.05-cast*0.6,'staff':-0.05-cast*1.9,
    'uarmR':-0.08-math.sin(t*1.4+1)*0.05+cast*0.35,'farmR':-0.06-math.sin(t*1.4+0.6)*0.05,
    'thighL':0.02,'thighR':-0.02,'bootL':-0.02,'bootR':0.02}
  # eyes
  e='eye'; 
  for b0 in BLINK:
    if b0<=t<b0+0.07 or b0+0.2<=t<b0+0.27: e='lid'
    elif b0+0.07<=t<b0+0.2: e='shut'
  if cast>0.3 and e=='eye': e='eyeA'
  pose['eyeL_img']=e+'L' if e!='eyeA' else 'eyeAL'; pose['eyeR_img']=e+'R' if e!='eyeA' else 'eyeAR'
  mo='mLine'
  if TALK[0]<=t<TALK[1]: mo=['mSmall','mOpen','mSmall','mLine','mSmirk','mSmall'][int(t*9)%6]
  if cast>0.3: mo='mOpen'
  if t>=CAST[1]: mo='mSmirk'
  pose['mouth_img']=mo
  if asm<1:
    for n in R: o=OFF[n]; pose[n+'_off']=(o[0]*(1-asm),o[1]*(1-asm),o[2]*(1-asm))
  sh=0
  if CAST[0]+0.6<=t<CAST[0]+1.0: sh=math.sin(t*90)*4*(1-seg(t,CAST[0]+0.6,CAST[0]+1.0))
  if sh: pose['root']=(pose['root'][0]+sh,pose['root'][1])

  Wm=draw(cv,pose,show=bones)
  # staff tip world position
  tip=(M(0,0,0,1)@Wm['staff']@np.array([20,6,1]))[:2]
  if cast>0.5:
    glow(cv,tip[0],tip[1],90,(170,225,255),0.8*cast)
    for i,(bk,ang) in enumerate([('boltA',-0.5),('boltB',0.6),('boltA',2.4)]):
      fl=(f//2+i)%3!=0
      if fl:
        b=IM[bk].rotate(math.degrees(ang+math.sin(t*20+i)*0.2),expand=1,resample=Image.BICUBIC); b=b.resize((int(b.width*K),int(b.height*K)))
        r=70+20*math.sin(t*12+i); cv.alpha_composite(b,(int((tip[0]+math.cos(ang)*r)*K-b.width/2),int((tip[1]+math.sin(ang)*r)*K-b.height/2)))
  # labels
  tag(cv,'RIG CUT-OUT 2D',930,120,seg(t,0.4,0.9),fill=(184,67,44),ink=(244,236,216))
  tag(cv,'19 bagian  •  18 sendi',930,200,seg(t,0.9,1.3),font=Fs)
  tag(cv,'1. bagian berkumpul',930,300,seg(t,0.6,1.0)*(1-seg(t,3.0,3.3)),font=Fs,rot=1)
  tag(cv,'2. idle: bernapas & berkedip',930,300,seg(t,3.0,3.3)*(1-seg(t,3.4,3.6)),font=Fs,rot=1)
  tag(cv,'3. bicara: ganti mulut',930,300,seg(t,3.4,3.7)*(1-seg(t,6.0,6.3)),font=Fs,rot=1)
  tag(cv,'4. aksi: angkat tongkat',930,300,seg(t,6.3,6.6)*(1-seg(t,8.8,9.1)),font=Fs,rot=1)
  tag(cv,'PETIR!',230,90,seg(t,6.9,7.1)*(1-seg(t,8.6,8.8)),fill=(42,58,106),ink=(244,236,216),rot=4)
  tag(cv,'5. kembali ke idle',930,300,seg(t,9.0,9.3),font=Fs,rot=1)
  tag(cv,'mata: buka / setengah / tutup / marah',930,560,seg(t,3.0,3.4),font=Fs,rot=-1)
  tag(cv,'mulut: 5 bentuk',930,630,seg(t,3.5,3.9),font=Fs,rot=1)
  fo=seg(t,DUR-0.5,DUR)
  out=cv.convert('RGB')
  if fo>0: out=Image.blend(out,Image.new('RGB',out.size,(20,16,30)),fo)
  p.stdin.write(out.tobytes())
p.stdin.close(); p.wait(); print('done')
