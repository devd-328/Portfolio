"""Draws the walkable street, its skies and the character sprites."""
from lib import *
from PIL import ImageChops
W,H,G=1500,170,146
def save(im,n,s=3,q=True):
    b=im.resize((im.width*s,im.height*s),0); b.save(OUT/n,optimize=True)
w=Image.new('RGBA',(W,H),(0,0,0,0)); li=Image.new('RGBA',(W,H),(0,0,0,0)); gl=li.copy()
p=w.load()
for x in range(W):
    t=max(0,1-x/560); y=int(120-20*t-8*math.sin(x/40)*t-3*math.sin(x/60))
    for yy in range(y,G): p[x,yy]=h('E39A66')
for x in range(0,520):
    t=max(0,1-x/500); y=int(136-18*t-6*math.sin(x/30+1)*t)
    for yy in range(y,G): p[x,yy]=h('DE8A4F') if yy>y+1 else h('F2B26A')
d=ImageDraw.Draw(w); d.rectangle((1335,114,W,G),fill=h('4E8C8A'))
for _ in range(110):
    x=random.randint(1335,W);y=random.randint(116,G-6); d.line((x,y,x+random.randint(2,7),y),fill=h(random.choice(['78AFA0','F4C77F','3F7677'])))
fort(w,24,128); camel(w,134,142)
for x0 in (300,455,610,765,905,1040): city(w,x0,144)
clock(w,1060,144); boat(w,1440,132)
tree(w,6,146,28,'7FA05A','54803F','3D6238'); 
for x,s,hh in((196,1.5,46),(405,1.1,40),(655,1.1,42),(920,1.2,44),(1180,1.7,50),(1325,1.5,44)): tree(w,x,147,hh,'8DAE5C','5C8746','41683B',s)
ground(w,G,'5C8746','8C5A4A','6B3F3D','A5705A')
d=ImageDraw.Draw(w); d.rectangle((286,G-5,1035,G),fill=h('C9A27C')); d.rectangle((286,G,1035,G),fill=h('6B3F3D'))
for x in range(286,1035,9): d.line((x,G-5,x,G-1),fill=h('A97F62'))
def glow(cx,cy,r,c='F9D36B',k=.9):
    q=gl.load()
    for x in range(max(0,cx-r),min(W,cx+r)):
        for y in range(max(0,cy-r),min(H,cy+r)):
            m=1-((x-cx)**2+(y-cy)**2)/(r*r)
            if m>0 and m*k>(BAY[y%4][x%4]+.5)/16: q[x,y]=h(c)[:3]+(70,)
def lit(x0,y0,x1,y1,c='F9D36B'): ImageDraw.Draw(li).rectangle((x0,y0,x1,y1),fill=h(c))
def shop(cx,wd,ht,wall,band,aw,door='5A2F3A',win=True,night='F9D36B'):
    x=cx-wd//2; l=L(w.size); y=G-ht
    l.r(x,y,x+wd,G,wall); l.r(x-2,y-3,x+wd+2,y,band); l.r(x+2,y+5,x+wd-2,y+19,band)
    for i in range(0,wd+4,6): l.r(x-2+i,y+24,min(x+3+i,x+wd+2),y+31+(1 if (i//6)%2 else 0),aw[(i//6)%2])
    l.r(x+wd-20,G-26,x+wd-7,G,door); l.r(x+wd-18,G-24,x+wd-9,G-14,'BFE0D0')
    if win: l.r(x+6,G-26,x+wd-26,G-9,door); l.r(x+8,G-24,x+wd-28,G-11,'BFE0D0')
    l.out(w)
    lit(x+wd-18,G-24,x+wd-9,G-14,night)
    if win: lit(x+8,G-24,x+wd-28,G-11,night)
    glow(cx,G-14,44); return x,y
# restaurant: skewers + karahi
x,y=shop(345,86,62,'A8201F','2B1728',('FFE9BF','C98A2B'))
l=L(w.size)
for i in range(0,80,8): l.p([(x+3+i,y+2),(x+6+i,y+4),(x+9+i,y+2)],'F2B23A')
l.r(x+12,G-17,x+34,G-15,'2B1728'); l.r(x+15,G-19,x+31,G-17,'D9602F'); l.r(x+18,G-20,x+21,G-19,'7FA05A'); l.r(x+26,G-20,x+28,G-19,'F9D36B'); w.alpha_composite(l.im); li.alpha_composite(l.im.crop((0,G-22,W,G-12)),(0,G-22))
# cafe: big cup on roof
x,y=shop(465,84,56,'F2C12E','5A3426',('5A3426','FFF3D6'))
l=L(w.size); l.r(455,y-22,478,y-5,'FFF3D6'); l.r(459,y-5,474,y-4,'FFF3D6'); l.r(479,y-18,483,y-16,'FFF3D6'); l.r(482,y-16,483,y-11,'FFF3D6'); l.r(479,y-11,483,y-9,'FFF3D6'); l.r(457,y-20,476,y-18,'7A4630'); l.r(463,y-14,470,y-9,'F2C12E'); l.out(w)
d=ImageDraw.Draw(w)
for i in(461,467,473): d.line((i,y-27,i,y-25),fill=h('FFF3D6')); d.line((i+1,y-30,i+1,y-28),fill=h('FFF3D6'))
# cinema
x,y=shop(590,96,70,'D9622B','3B2036',('3B2036','FFF3D6'),win=False)
l=L(w.size); l.r(566,y-24,614,y-4,'3B2036'); l.r(569,y-21,611,y-7,'FFF3D6'); l.p([(586,y-19),(586,y-9),(596,y-14)],'C4402F'); l.out(w); li.alpha_composite(l.im)
l=L(w.size); 
for i,c in((8,'2F6F73'),(28,'7A3B6B')): l.r(x+i,G-30,x+i+15,G-9,c); l.r(x+i+3,G-26,x+i+12,G-18,'F2B23A'); l.r(x+i+5,G-16,x+i+10,G-13,'FFF3D6')
l.out(w)
for i in range(x,x+98,5): d.point((i,y-1),fill=h('F9D36B')); lit(i,y-2,i+1,y-1)
glow(590,y-12,36)
# hall: pediment, columns, flags
x,y=shop(725,100,54,'DDEBD3','2F8F5B',('2F8F5B','FFF3D6'),'24533A')
l=L(w.size); l.p([(x-4,y-4),(725,y-24),(x+104,y-4)],'2F8F5B'); l.p([(x+14,y-7),(725,y-19),(x+86,y-7)],'DDEBD3'); l.r(720,y-13,729,y-8,'2F8F5B'); l.r(724,y-38,725,y-24,'7A4630'); l.p([(726,y-38),(738,y-34),(726,y-30)],'F2B23A'); l.out(w)
l=L(w.size)
for a,b,c in((12,0,'F2B23A'),(21,3,'C4402F'),(31,0,'6A7FA0'),(40,4,'F08A4B'),(50,1,'2F8F5B')): l.r(x+a,G-22+b,x+a+6,G-17+b,c)
w.alpha_composite(l.im); li.alpha_composite(l.im)
# workshop: gear + exo leg in window
x,y=shop(855,92,60,'2F6F73','1F3F4A',('F2B23A','1F3F4A'),'1F3F4A')
l=L(w.size)
for a in range(8):
    t=a*math.pi/4; gx,gy=855+12*math.cos(t),y-15+12*math.sin(t); l.r(int(gx)-2,int(gy)-2,int(gx)+2,int(gy)+2,'BFC7BF')
l.e(844,y-26,866,y-4,'BFC7BF'); l.e(850,y-20,860,y-10,'2F6F73'); l.out(w)
l=L(w.size); l.r(x+20,G-23,x+23,G-18,'3B2036'); l.r(x+19,G-18,x+24,G-17,'F2B23A'); l.r(x+22,G-17,x+24,G-13,'3B2036'); l.r(x+22,G-13,x+28,G-12,'F2B23A')
l.r(x+38,G-23,x+41,G-18,'3B2036'); l.r(x+37,G-18,x+42,G-17,'F2B23A'); l.r(x+38,G-17,x+40,G-13,'3B2036'); l.r(x+38,G-13,x+44,G-12,'F2B23A'); w.alpha_composite(l.im); li.alpha_composite(l.im)
stall(w,216,G); lit(224,G-26,258,G-17,'F9B84F'); l=L(w.size); l.r(228,G-21,234,G-16,'5A2F3A'); [l.r(i,G-19,i+2,G-16,'9A5A33') for i in(241,246,251)]; li.alpha_composite(l.im); glow(241,G-20,40)
truck(w,950,G+6); glow(1022,G-12,18,'FFF3C9'); lit(1006,G-9,1010,G-5,'FFF3C9')
# stage
l=L(w.size); l.r(1072,G-12,1150,G,'7A4630'); l.r(1074,G-56,1077,G-12,'3B2036'); l.r(1145,G-56,1148,G-12,'3B2036'); l.r(1078,G-50,1144,G-12,'7A3B6B'); l.r(1084,G-46,1138,G-28,'FFF3D6')
for i in range(1078,1145,8): l.r(i,G-50,i+3,G-12,'692F5C') if not 1080<i<1138 else None
l.r(1110,G-24,1112,G-12,'3B2036'); l.r(1109,G-27,1113,G-25,'BFC7BF'); l.out(w); li.alpha_composite(L(w.size).im)
for i,c in enumerate(['C4402F','F2B23A','2F6F73','F08A4B','5C8746','F2B23A','C4402F','2F6F73','F08A4B']):
    q=L(w.size); bx=1076+i*8; by=G-58+[0,2,3,4,4,4,3,2,0][i]; q.p([(bx,by),(bx+6,by),(bx+3,by+6)],c); w.alpha_composite(q.im); li.alpha_composite(q.im)
l=L(w.size); l.r(1084,G-46,1138,G-28,'FFF3D6'); l.r(1090,G-42,1122,G-40,'7A3B6B'); l.r(1090,G-37,1132,G-36,'F2B23A'); l.r(1090,G-33,1114,G-32,'F2B23A'); w.alpha_composite(l.im); li.alpha_composite(l.im); glow(1111,G-34,46)
# park bench + flowers
l=L(w.size); l.r(1232,G-10,1262,G-8,'9A5A33'); l.r(1232,G-17,1262,G-14,'9A5A33'); l.r(1235,G-8,1236,G,'3B2036'); l.r(1258,G-8,1259,G,'3B2036'); l.out(w)
for _ in range(34):
    x=random.randint(1155,1330); c=h(random.choice(['FFF3D6','F2B23A','E8697A'])); d.point((x,G-6),fill=c); d.point((x+1,G-6),fill=c)
# lamps
for x in (290,407,528,657,790,912,1055,1165,1300):
    l=L(w.size); l.r(x,G-44,x+1,G,'3B2036'); l.r(x-3,G-48,x+4,G-44,'F2B23A'); l.r(x-4,G-50,x+5,G-49,'3B2036'); l.out(w); lit(x-3,G-48,x+4,G-44,'FFF3C9'); glow(x,G-44,26)
# fire by the sea
FLAMES=[((-6,15,-2,10,1,23,5,11,8,14),(-2,10,1,15,5,7)),((-7,11,-3,13,-1,21,4,14,8,9),(-3,8,0,13,4,9)),((-5,17,-1,11,3,20,5,13,8,17),(-1,9,2,14,5,6))]
def fire(b,cx,g,f=0):
    o,i=FLAMES[f]; pts=lambda v:[(cx+v[k],g-v[k+1]) for k in range(0,len(v),2)]
    l=L(b.size); l.r(cx-12,g,cx+12,g+2,'7A4630'); l.r(cx-8,g-3,cx+8,g-1,'9A5A33')
    l.p([(cx-9,g-2),*pts(o),(cx+10,g-2)],'F08A4B'); l.p([(cx-5,g-2),*pts(i),(cx+6,g-2)],'F9D36B'); l.r(cx-1,g-7,cx+2,g-2,'FFF3C9'); l.out(b)
glow(1410,G-6,58,'F08A4B',1.1); w0,li0=w.copy(),li.copy()
def with_fire(f):
    w,li=w0.copy(),li0.copy(); fire(w,1410,G+5,f); fire(li,1410,G+5,f); return w,nightfall(w,li)
def nightfall(w,li):
    a=w.getchannel('A'); n=ImageChops.multiply(w.convert('RGB'),Image.new('RGB',w.size,h('7A5A96')[:3])).convert('RGBA'); n.putalpha(a)
    hard=n.copy(); hard.alpha_composite(gl); base=gl.copy(); n=Image.composite(hard,base,a.point(lambda v:255 if v else 0)); n.alpha_composite(li); return n
frames=[with_fire(f) for f in range(3)]; w,n=frames[0]
save(w,'street-day.png'); save(n,'street-night.png')
# flame frames: the first is empty, because the street already shows it
for k,name in enumerate(('fire-day.png','fire-night.png')):
    sh=Image.new('RGBA',(32*3,32),(0,0,0,0))
    for f in(1,2): sh.paste(changes(frames[0][k],frames[f][k]).crop((1394,124,1426,156)),(32*f,0))
    save(sh,name)
# steam above the tea stall's kettle
sh=Image.new('RGBA',(12*3,22),(0,0,0,0)); q=sh.load()
for f in range(3):
    for y in range(3,22):
        if (y+f*2)%6<4:
            x=12*f+5+[0,1,1,0,-1,-1][(y+f*2)//2%6]
            for c in(0,1): q[x+c,y]=h('FFF3D6')[:3]+(230 if y>14 else 170 if y>8 else 90,)
save(sh,'steam.png')
# skies (tile 300 wide)
def mksky(n,stops,stars=0):
    im=Image.new('RGBA',(300,H)); sky(im,stops,0,128); q=im.load(); dd=ImageDraw.Draw(im)
    for _ in range(stars):
        q[random.randint(0,299),random.randint(0,90)]=h(random.choice(['F9D36B','FFE9BF','A9748A']))
    if not stars:
        for x,y,ww in((30,40,44),(170,22,50),(236,58,30)):
            for k,(o,e) in enumerate(((4,ww-10),(0,ww),(6,ww-4))): dd.rectangle((x+o,y+k*2,x+e,y+k*2+1),fill=h(n[1] if k<2 else n[2]))
    save(im,n[0])
mksky(('sky-day.png','FFE3A0','FBD283'),['F9CF6B','F9CF6B','F8BC62','F4A25C','EE8A5E'])
mksky(('sky-dusk.png','F7B58A','F2A07E'),['EF8F62','EF8F62','E4767095'[:6],'C95F78','A9527A'])
mksky(('sky-night.png','',''),['3A2145','3A2145','4C2A52','6A3858'],70)
# ---- sprites
def devf(b,x,g,legs):
    l=L(b.size); r=lambda a,bb,c,dd,k:l.r(x+a,g-34+bb,x+c,g-34+dd,k); S,HR,SH,J='D69A6A','4A2A2A','34405E','6A7FA0'
    r(-3,12,1,21,'C4512D'); r(-3,16,-2,20,'E9A23B')
    (a1,a2)=legs
    r(5+a1,23,8+a1,31,'566A8C'); r(5+a1,32,9+a1,33,'FFE9BF'); r(4+a2,23,7+a2,31,J); r(4+a2,32,8+a2,33,'FFE9BF'); r(3,22,9,25,J)
    r(1,11,10,22,SH); r(4,13,6,20,'465478'); r(5,20,7,21,S); r(2,2,10,10,S); r(1,0,10,3,HR); r(1,3,3,6,HR); r(9,-1,11,1,HR); r(7,9,9,9,'8A5238')
    l.out(b); q=b.load(); q[x+8,g-29]=K; q[x+8,g-28]=K
sh=Image.new('RGBA',(24*3,38),(0,0,0,0))
for i,lg in enumerate(((2,0),(-4,5),(5,-3))): devf(sh,24*i+7,37,lg)
save(sh,'dev-sheet.png')
def dogw(b,x,g,f,C=('D9924E','A9622F','FFE9BF'),scarf='2F6F73'):
    l=L(b.size); r=lambda a,bb,c,dd,k:l.r(x+a,g-18+bb,x+c,g-18+dd,k); T,B,Wt=C
    o=[(0,0,0,0),(-2,3,2,-2),(2,-2,-2,2),(0,0,0,0)][f]
    r(7+o[0],13,8+o[0],16,B); r(16+o[1],13,17+o[1],16,B); r(4,7,18,12,T); r(6,12,15,12,Wt); r(5,6,15,6,T)
    r(4+o[2],12,5+o[2],17,T); r(5+o[2],17,6+o[2],17,Wt); r(13+o[3],12,14+o[3],17,T); r(14+o[3],17,15+o[3],17,Wt)
    r(16,4,20,10,T); r(17,9,19,11,Wt); r(18,0,24,6,T); r(24,3,27,6,Wt); r(22,6,26,6,Wt); r(18,-3,19,0,B); r(22,-2,23,0,B)
    u={1:-1,3:-2}.get(f,0)
    r(2,6,4,8,T); r(0+u,2,2+u,6,T); r(2+u,1,4+u,2,T); r(8,6,12,8,B); r(16,6,20,7,scarf); r(15,8,16,10,scarf)
    l.out(b); q=b.load()
    for a,bb in((22,2),(22,3),(27,3),(26,3)): q[x+a,g-18+bb]=K
# three walking frames, then one with the tail swung for wagging
sh=Image.new('RGBA',(34*4,26),(0,0,0,0))
for i in range(4): dogw(sh,34*i+3,25,i)
save(sh,'dog-sheet.png')
def sit(b,x,g,C,happy):
    l=L(b.size); r=lambda a,bb,c,dd,k:l.r(x+a,g-22+bb,x+c,g-22+dd,k); T,B,Wt=C
    r(3,14,13,21,T); r(5,10,14,16,T); r(12,12,15,21,T); r(13,13,15,17,Wt); r(13,21,17,21,Wt); r(5,21,10,21,Wt)
    if happy==1: r(0,12,2,16,T); r(-1,9,0,12,T)
    elif happy: r(0,14,2,16,T); r(-2,12,0,14,T)
    else: r(-1,19,3,21,T)
    r(10,3,17,10,T); r(17,6,20,9,Wt); r(10,0,11,4,B); r(15,0,16,3,B); r(5,14,8,17,B)
    if happy: r(18,10,19,12,'E8697A')
    l.out(b); q=b.load(); q[x+20,g-16]=K; q[x+19,g-16]=K; q[x+15,g-17]=K
    if not happy: q[x+15,g-16]=K
CO=[('A9622F','7A4630','FFE9BF'),('3F3A4A','2B1728','FFF3D6'),('F2D9A6','C99F62','FFF3D6'),('FFF3D6','9A8F9A','FFFFFF'),('E9A23B','FFF3D6','FFF3D6')]
sh=Image.new('RGBA',(26*5,24*3),(0,0,0,0))
for i,c in enumerate(CO):
    for k in(0,1,2):
        t=Image.new('RGBA',(26,24),(0,0,0,0)); sit(t,3,23,c,k); sh.alpha_composite(t,(26*i,24*k))
save(sh,'strays.png')
