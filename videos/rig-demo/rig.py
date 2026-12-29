import numpy as np, math, sys, os
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
S='/tmp/claude-0/s/333457067772/scratchpad/rig'
K=1.5; W,H=int(1280*K),int(720*K)
def load(k): return Image.open(f'{S}/{k}.png').convert('RGBA')
IM={k[:-4]:load(k[:-4]) for k in os.listdir(S) if k.endswith('.png') and k not in ('strip.png','prev.png')}
# coat lining -> transparent
c=np.array(IM['coat']).astype(int); dist=np.abs(c[:,:,:3]-np.array([148,164,188])).sum(2); mk=(dist<45)&(c[:,:,3]>0)
lab,_=ndimage.label(mk); L=lab[110,103]
if L: hole=ndimage.binary_dilation(lab==L,iterations=1); c[:,:,3]=np.where(hole,0,c[:,:,3])
IM['coat']=Image.fromarray(c.astype(np.uint8))
def M(tx=0,ty=0,r=0,s=1):
  cs,sn=math.cos(r)*s,math.sin(r)*s; return np.array([[cs,-sn,tx],[sn,cs,ty],[0,0,1.]])
# rig: name -> (image, parent, attach(x,y in parent local), pivot(x,y local))
R={
 'torso':('torso',None,(0,0),(64,150)),
 'capeB':('capeB','torso',(64,34),(132,18)),
 'hairB':('hairB','head',(92,52),(89,44)),
 'head':('head','torso',(64,16),(92,170)),
 'eyeL':('eyeL','head',(64,92),(27,25)),'eyeR':('eyeR','head',(122,92),(27,25)),
 'mouth':('mLine','head',(93,138),(19,15)),
 'hairF':('hairF','head',(92,40),(85,38)),
 'crown':('crown','head',(92,14),(90,62)),
 'coat':('coat','torso',(64,14),(103,22)),
 'uarmR':('uarmR','torso',(116,48),(21,10)),'farmR':('farmR','uarmR',(21,60),(21,12)),
 'uarmL':('uarmL','torso',(12,48),(21,10)),'farmL':('farmL','uarmL',(21,60),(21,12)),
 'thighL':('thighL','torso',(40,166),(27,12)),'bootL':('bootL','thighL',(27,100),(30,14)),
 'thighR':('thighR','torso',(90,166),(27,12)),'bootR':('bootR','thighR',(27,100),(30,14)),
 'staff':('staff','farmL',(21,100),(20,118)),
}
ORDER=['capeB','hairB','uarmR','farmR','thighL','thighR','bootL','bootR','torso','coat','head','eyeL','eyeR','mouth','hairF','crown','uarmL','farmL','staff']
def world(pose):
  Wm={}
  def get(n):
    if n in Wm: return Wm[n]
    img,par,att,piv=R[n]; a=pose.get(n,0); sw=pose.get(n+'_img')
    if par is None: base=M(*pose['root'])
    else: base=get(par)@M(att[0],att[1])
    m=base@M(0,0,a)@M(-piv[0],-piv[1]); Wm[n]=m; return m
  for n in R: get(n)
  for n in R:
    o=pose.get(n+'_off')
    if o: Wm[n]=M(o[0],o[1],o[2] if len(o)>2 else 0)@Wm[n]
  return Wm
  def _x(): pass
  for n in R: get(n)
  return Wm
def draw(canvas,pose,show=0):
  Wm=world(pose); G=M(0,0,0,K)
  for n in ORDER:
    img=IM[pose.get(n+'_img',R[n][0])]; m=G@Wm[n]; inv=np.linalg.inv(m)
    t=img.transform((W,H),Image.AFFINE,data=tuple(inv[:2].reshape(-1)),resample=Image.BICUBIC); canvas.alpha_composite(t)
  if show>0:
    ov=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(ov)
    for n,(img,par,att,piv) in R.items():
      p=(G@Wm[n]@np.array([piv[0],piv[1],1]))[:2]
      if par: q=(G@Wm[par]@np.array([R[par][3][0],R[par][3][1],1]))[:2]; d.line([tuple(q),tuple(p)],fill=(184,67,44,int(220*show)),width=5)
      d.ellipse([p[0]-9,p[1]-9,p[0]+9,p[1]+9],fill=(255,211,77,int(255*show)),outline=(26,22,48,int(255*show)),width=3)
    canvas.alpha_composite(ov)
  return Wm
