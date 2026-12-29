# Contoh spec default (disetujui pengguna, videos/chisaki-wni v4): BGM aman untuk headset, tanpa ambience, SFX per kejadian + aksen.
PITCH={'crk1':0.2,'rmb1':0.1,'wall1':0.1,'blk1':0.2,'glv1':0.2,'gls1':0.2,'pole1':0.2,'ping1':0.1,'coin1':0.3,'fall1':0.2,'fly1':0.2,'pencil':0.2,'sparkle':0.2,'chime':0.2,'boom':0.3,'page':0.3}
MAXLEN={'crk1':1.0,'rmb1':3.0,'wall1':3.2,'blk1':0.5,'glv1':0.8,'gls1':0.8,'pole1':0.6,'ping1':0.4,'coin1':1.6,'fall1':1.4,'fly1':1.2,'pencil':1.2,'sparkle':2.0,'chime':2.2,'boom':2.6,'page':1.0}
AMBDB=-14; DUCK=3; AMBDUCK=0; DIPS=[]; MOFF={}; AMBX=[]
AMB={}
MUSICG=0.10
MUSICAF='loudnorm=I=-18:TP=-2,highpass=f=140,lowpass=f=5000,stereotools=slev=0.55'
def MUSIC(ST,D): return [(0,D,'mu_ch',0,-2)]
ACC=[(0,'yakuza','boom',0,-20),(1,'hierarki','pencil',0.3,-18),(2,'jijik','boom',0,-19),(3,'kasihan','pencil',0.3,-17),(3,'tujuan','sparkle',0.3,-21),
(6,'menyerahkan','coin1',0.2,-15),(7,'sarung','glv1',0.2,-18),(9,'menjelaskan','page',0,-17),(10,'jadi','boom',0,-20),(11,'berita','ping1',0.3,-15),
(12,'tekanan','boom',0,-19),(13,'bayaran','coin1',0.3,-17),(14,'menggadaikan','boom',0,-19),(15,'satgas','chime',0,-18),
(16,'pecah','gls1',0.3,-14),(16,'merusak','pole1',-0.3,-15),(17,'melepas','glv1',0.3,-14),(18,'menyentuh','crk1',-0.3,-13),(18,'jalan','rmb1',0,-17),
(19,'terbongkar','crk1',-0.2,-13),(19,'terbongkar','rmb1',0,-16),(19,'tersusun','wall1',0.1,-13),(19,'dinding','blk1',0.1,-15),
(20,'menyerbu','fly1',0.3,-17),(20,'menyentuh','crk1',-0.3,-14),(21,'runtuh','rmb1',0.2,-14),(21,'jatuh','fall1',0.2,-13),(22,'kekacauan','boom',0,-20),
(23,'teringat','chime',0.2,-19),(24,'berguna','pencil',0,-17),(25,'dibeli','coin1',0.3,-18),(26,'ironisnya','boom',0,-19),(27,'menasihati','pencil',0.3,-17),
(28,'sembako','sparkle',0.3,-21),(29,'masih','sparkle',0.3,-21),(30,'berpura','boom',0,-20),(31,'bela','boom',0,-19)]
