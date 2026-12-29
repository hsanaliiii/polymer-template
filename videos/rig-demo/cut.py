from PIL import Image; import numpy as np, json
from scipy import ndimage
S='/tmp/claude-0/s/333457067772/scratchpad/rig'
im=Image.open(S+'/sheet.jpg').convert('RGB'); A=np.array(im).astype(int)
bg=np.array([252,235,219]); d=np.abs(A-bg).sum(2)
m=d>40; m=ndimage.binary_closing(m,iterations=2); m=ndimage.binary_fill_holes(m)
lab,n=ndimage.label(m); objs=ndimage.find_objects(lab)
P={'head':4,'hairF':3,'hairB':2,'crown':1,'eyeL':5,'eyeR':6,'lidL':9,'lidR':10,'shutL':13,'shutR':14,'browAL':7,'browAR':8,'eyeAL':11,'eyeAR':12,'mSmirk':17,'mOpen':15,'mSmall':16,
'torso':28,'coat':25,'capeL':26,'capeR':27,'capeB':29,'uarmL':38,'uarmR':41,'farmL':47,'farmR':50,'fist':48,'thighL':34,'thighR':35,'bootL':53,'bootR':51,'sword':36,'staff':37,'boltA':44,'boltB':56}
meta={}
def save(k,y0,y1,x0,x1,mk=None):
  dd=d[y0:y1,x0:x1]; al=np.clip((dd-18)/40,0,1)
  if mk is not None: al=np.where(mk,np.maximum(al,ndimage.binary_erosion(mk,iterations=2)),0)
  rgba=np.dstack([A[y0:y1,x0:x1],(al*255)]).astype(np.uint8); Image.fromarray(rgba).save(f'{S}/{k}.png'); meta[k]=[x0,y0,x1-x0,y1-y0]
for k,i in P.items():
  sl=objs[i-1]; y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
  save(k,y0,y1,x0,x1,lab[y0:y1,x0:x1]==i)
save('mLine',226,256,920,958); save('mLine2',226,256,1210,1262)
json.dump(meta,open(S+'/meta.json','w'))
ks=list(meta); W=sum(meta[k][2] for k in ks)+10*len(ks); H=max(meta[k][3] for k in ks)
c=Image.new('RGB',(W,H),(255,0,255)); x=0
for k in ks: p=Image.open(f'{S}/{k}.png'); c.paste(p,(x,0),p); x+=p.width+10
c.save(S+'/strip.png'); print(len(ks))
