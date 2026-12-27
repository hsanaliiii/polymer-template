# freesound-fetch.py OUTDIR QUERIES.json — QUERIES: {"key":["search words",min_s,max_s,count]}. Scrapes the CC0-filtered freesound.org search page (no API key), downloads -hq previews to OUTDIR/key/i.mp3 and writes OUTDIR/manifest.json (id, user, title, dur, file) for credits.
import re,sys,json,time,subprocess,os,html,urllib.parse
OUT=sys.argv[1]; Q=json.load(open(sys.argv[2]))
man=json.load(open(OUT+'/manifest.json')) if os.path.exists(OUT+'/manifest.json') else {}
def get(url,dst):
  for i in range(4):
    r=subprocess.run(['curl','-s','-L','-A','Mozilla/5.0 (reel-builder)','-o',dst,'-w','%{http_code}',url],capture_output=True,text=True)
    if r.stdout=='200': return True
    time.sleep(3+i*4)
  return False
for key,(q,dmin,dmax,n) in Q.items():
  if key in man and len(man[key])>=n: continue
  u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':'license:"Creative Commons 0"'})
  h=OUT+'/'+key+'.html'
  if not get(u,h): print('FAIL',key); continue
  t=open(h,encoding='utf8',errors='ignore').read(); res=[]
  for m in re.finditer(r'data-sound-id="(\d+)"\s+data-username="([^"]+)".*?data-mp3="([^"]+)".*?data-title="([^"]*)"\s+data-duration="([\d.]+)"',t,re.S):
    sid,user,mp3,title,dur=m.groups(); dur=float(dur)
    if dmin<=dur<=dmax and sid not in [r['id'] for r in res]: res.append({'id':sid,'user':user,'title':html.unescape(title),'dur':dur,'mp3':mp3.replace('-lq.mp3','-hq.mp3')})
  res=res[:n]; os.makedirs(OUT+'/'+key,exist_ok=True)
  for i,r in enumerate(res):
    f=f'{OUT}/{key}/{i}.mp3'
    if not os.path.exists(f): get(r['mp3'],f); time.sleep(1)
    r['file']=f
  man[key]=res; json.dump(man,open(OUT+'/manifest.json','w'),indent=1)
  print(key,len(res),[round(r['dur'],1) for r in res]); time.sleep(2.5)
