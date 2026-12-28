PITCH={'paper':1,'stamp':0.6,'boom':0.5,'wave':0.4,'bigsplash':0.6,'splash':0.8,'growl':0.6,'ping':0.3}
MAXLEN={'paper':1.2,'tape':1.2,'crumple':1.6,'pencil':1.6,'stamp':1.0,'ping':1.0,'boom':4.0,'wave':6.0,'bigsplash':3.0,'splash':2.0,'growl':2.5,'bucket':2.5,'pour':3.0,'page':1.2}
AMBDB=-12; DUCK=7; MUSICG=0.5
V='amb_village'; NI='amb_night'; DR='amb_dry'; RV='amb_river'; OC='amb_ocean'
AMB={'s0':(OC,-14),'s1':V,'s2':(OC,-14),'s3':V,'bab1':V,'s4':V,'s5':V,'s6':V,'s7':V,'s8':V,'bab2':NI,'s9':NI,'s10':NI,'s11':NI,
 's12':V,'s13':V,'s14':V,'s15':V,'s16':V,'bab3':DR,'s17':DR,'s18':DR,'s19':DR,'s20':DR,'s21':(OC,-10),'s22':DR,'s23':(V,-16),
 'bab4':(V,-16),'s24':(V,-16),'s25':(V,-16),'s26':(V,-16),'s27':(V,-16),'s28':NI,'s29':(V,-16),'s30':(V,-16),'bab5':RV,'s31':RV,'s32':(OC,-12),'s33':(V,-16),'s34':RV,'s35':(V,-16),'s36':RV}
AMBX=[('s18','amb_crowd',-18,0.3),('s28','amb_crowd',-20,0.2)]
MOFF={}
def MUSIC(ST,D):
  b=[ST['bab%d'%i][0] for i in range(1,6)]
  return [(0,b[0],'mu_mystery',1,-2),(b[0],b[1],'mu_calm',0,-3),(b[1],b[2],'mu_tense',1,-2),(b[2],b[3],'mu_epic',1,-3),(b[3],b[4],'mu_reflect',1,-2),(b[4],D,'mu_warm',1,-2)]
DIPS=[(11,0.6,14),(12,0.4,6),(33,0.6,14),(36,0.5,8)]
p='paper'; pc='pencil'; stp='stamp'
ACC=[(0,'lautan','wave',0,-9),(0,'jurus',p,0.5,-12),
(1,'tanah',p,0.4,-11),(1,'pajak',stp,0.4,-7),
(2,'kisame',p,0.4,-10),(2,'monster',p,0.4,-12),(2,'menguasai',p,0.4,-12),(2,'namanya','splash',-0.3,-17),
(3,'aturan',p,0.4,-10),(3,'air',pc,0.4,-11),(3,'samehada','growl',-0.4,-16),
(4,'warga',p,0,-10),(4,'sumur',p,0.5,-12),(4,'bayangkan',stp,0.8,-13),
(5,'menimba','bucket',0.1,-10),(5,'memasak',p,-0.2,-12),(5,'mandi',p,0.1,-12),(5,'mencuci',p,0.4,-12),
(6,'datar',p,0.4,-11),(6,'samehada',pc,-0.3,-11),
(7,'menciptakannya','splash',-0.1,-13),(7,'mudah',p,0.6,-11),(7,'ketiadaan',p,0.6,-11),(7,'ketiadaan',pc,0.5,-13,0,0.2),
(8,'manusia',p,0.3,-10),(8,'perdebatan',pc,0.3,-11),
(9,'pesan','ping',0.4,-9),(9,'pesan','ping',0.4,-11,0,0.22),(9,'pesan','ping',0.4,-12,0,0.45),
(10,'mencari',p,0.4,-10),(10,'percaya',p,-0.4,-14),
(11,'cek',p,0.6,-11),(11,'menurut',stp,0.6,-13),(11,'hoaks',stp,0,-5),(11,'hoaks','crumple',0,-10,0,0.2),
(12,'pajak',p,0.2,-10),(12,'diatur',stp,0.8,-13),(12,'dipungut',pc,-0.2,-12),
(13,'dikecualikan',stp,0.4,-7),(13,'rumah',p,0.4,-12),(13,'pertanian',p,0.4,-12),(13,'ibadah',p,0.4,-12),
(14,'dikenai',p,0,-11),(14,'hotel',p,-0.6,-11),(14,'industri',p,0,-11),(14,'cuci',p,0.6,-11),(14,'peraturan',p,0,-12),
(15,'pajak',p,-0.5,-10),(15,'pdam',p,0.5,-10,1),(15,'bukan',stp,0,-10),(15,'pipa','pour',0.5,-14),
(16,'bukan',p,0.4,-10),(16,'jumlah',pc,0.1,-11),(16,'tujuan',pc,0.4,-11),(16,'caranya',pc,0.7,-11),
(17,'kemarau',p,-0.5,-11),(17,'kemarau',stp,0.7,-13,0,0.1),
(18,'jeriken','bucket',-0.2,-11),(18,'sumber',p,0.6,-12),
(19,'kemampuan','boom',0,-9),(19,'kemampuan',p,0,-12,0,0.1),
(20,'teknik',p,0,-11),(20,'hiu','splash',0.3,-7),(20,'melesat','bigsplash',0.5,-6),(20,'pertunjukan',p,0.4,-12),
(21,'gelombang',p,0,-11),(21,'lautan','wave',0,-4),(21,'lautan','bigsplash',0,-7,0,0.1),(21,'lautan','boom',0,-9),
(22,'pemurnian',p,0.4,-11),(22,'diperiksa','pour',0.4,-11),(22,'layak',p,0.4,-11),
(23,'menggeram','growl',-0.3,-6),(23,'pedang',p,-0.3,-12),(23,'menyerap',p,0.4,-11),(23,'menyedot',p,0.4,-11),(23,'menghapus',p,0.4,-11),
(24,'membandingkan',p,0.3,-10),
(25,'keluarga','bucket',-0.5,-12),(25,'rata',p,0.3,-11),(25,'rata',stp,0.8,-13,0,0.1),
(26,'besar',p,0.3,-11),
(27,'berlebihan',p,-0.5,-11),(27,'habis',p,0.5,-11),(27,'turun','boom',0,-13),
(28,'hoaks','ping',-0.3,-11),(28,'hoaks','ping',0.2,-12,0,0.25),(28,'hoaks','ping',0.5,-13,0,0.5),(28,'dijelaskan',p,0.6,-12),
(29,'jika',p,0.3,-11),(29,'aturan',p,0.3,-11),
(30,'pembela',p,0.4,-11),(30,'tidak',pc,0.4,-10),(30,'monster',p,0.4,-11),
(31,'senyum',p,0.5,-12),
(32,'kekuatan',p,0.5,-11),(32,'duniaku','wave',0,-14),
(33,'kebutuhan',p,-0.5,-11),(33,'kekuasaan',p,0,-11),(33,'aturan',p,0.5,-11),(33,'kaki',p,0,-12),
(35,'menurutmu',p,0,-11),(36,'tulis',p,0.3,-12)]
for i in range(1,6): ACC+= [(-1,('bab%d'%i,0.05),'boom',0,-9),(-1,('bab%d'%i,0.1),'page',0,-11),(-1,('bab%d'%i,0.55),'tape',0,-11)]

# revisi: BGM stabil, tanpa ducking/dip, lebih pelan
DUCK=0; AMBDUCK=0; DIPS=[]; MUSICG=0.22
# revisi 2: tanpa BGM, SFX hanya aksen penting
MUSICG=0.0
ACC=[(0,'lautan','wave',0,-12),(9,'pesan','ping',0.4,-11),(11,'hoaks',stp,0,-8),(13,'dikecualikan',stp,0.4,-11),
(20,'melesat','bigsplash',0.5,-9),(21,'lautan','wave',0,-7),(23,'menggeram','growl',-0.3,-10),(28,'hoaks','ping',0,-13)]
