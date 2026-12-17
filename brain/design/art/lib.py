"""Shared pixel-art helpers. Needs Pillow. Run street.py and night.py to rebuild public/pixel."""
from pathlib import Path
OUT = Path(__file__).resolve().parents[3] / 'public' / 'pixel'
from PIL import Image, ImageDraw
import random, math
random.seed(7)
def h(c): c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in (0,2,4))+(255,)
K=h('3B2036')
BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
def sky(im,stops,y0,y1):
    p=im.load(); n=len(stops)-1
    for y in range(im.height):
        t=min(max((y-y0)/(y1-y0),0),.9999)*n; i=int(t); f=t-i
        for x in range(im.width):
            p[x,y]=h(stops[i+1] if f>(BAY[y%4][x%4]+.5)/16 else stops[i])
class L:
    def __init__(s,size): s.im=Image.new('RGBA',size,(0,0,0,0)); s.d=ImageDraw.Draw(s.im)
    def r(s,x0,y0,x1,y1,c): s.d.rectangle((x0,y0,x1,y1),fill=h(c))
    def e(s,x0,y0,x1,y1,c): s.d.ellipse((x0,y0,x1,y1),fill=h(c))
    def p(s,pts,c): s.d.polygon(pts,fill=h(c))
    def out(s,base,col=K):
        a=s.im.getchannel('A').load(); W,H=s.im.size; o=Image.new('RGBA',s.im.size,(0,0,0,0)); q=o.load()
        for y in range(H):
            for x in range(W):
                if not a[x,y] and any(0<=x+i<W and 0<=y+j<H and a[x+i,y+j] for i,j in((1,0),(-1,0),(0,1),(0,-1))): q[x,y]=col
        base.alpha_composite(o); base.alpha_composite(s.im)
def dog(base,x,g,scarf='2F6F73'):
    l=L(base.size); r=lambda a,b,c,d,k:l.r(x+a,g-18+b,x+c,g-18+d,k)
    T,B,W='D9924E','A9622F','FFE9BF'
    r(7,13,8,16,B); r(16,13,17,16,B)
    r(4,7,18,12,T); r(6,12,15,12,W); r(5,6,15,6,T)
    r(4,12,5,17,T); r(5,17,6,17,W); r(13,12,14,17,T); r(14,17,15,17,W)
    r(16,4,20,10,T); r(17,9,19,11,W)
    r(18,0,24,6,T); r(24,3,27,6,W); r(22,6,26,6,W)
    r(18,-3,19,0,B); r(22,-2,23,0,B)
    r(2,6,4,8,T); r(0,2,2,6,T); r(2,1,4,2,T); r(4,3,4,3,W)
    r(8,6,12,8,B)
    r(16,6,20,7,scarf); r(15,8,16,10,scarf)
    l.out(base); p=base.load(); p[x+22,g-18+2]=K; p[x+22,g-18+3]=K; p[x+27,g-18+3]=K; p[x+26,g-18+3]=K
def dev(base,x,g):
    l=L(base.size); r=lambda a,b,c,d,k:l.r(x+a,g-34+b,x+c,g-34+d,k)
    S,H,SH,J='D69A6A','4A2A2A','34405E','6A7FA0'
    r(-3,12,1,21,'C4512D'); r(-3,16,-2,20,'E9A23B')
    r(2,23,5,31,J); r(8,23,10,31,'566A8C'); r(2,32,6,33,'FFE9BF'); r(8,32,12,33,'FFE9BF')
    r(1,11,10,22,SH); r(4,13,6,20,'465478'); r(5,20,7,21,S)
    r(2,2,10,10,S); r(1,0,10,3,H); r(1,3,3,6,H); r(9,-1,11,1,H); r(7,9,9,9,'8A5238')
    l.out(base); p=base.load(); p[x+8,g-34+5]=K; p[x+8,g-34+6]=K
def tree(base,x,g,hgt,c1,c2,c3,s=1):
    l=L(base.size); l.r(x-2,g-hgt,x+1,g,'7A4630'); l.r(x+2,g-hgt+8,x+6,g-hgt+9,'7A4630')
    for dx,dy,w in((-14,-8,18),(-2,-12,20),(-10,-18,20),(4,-4,14)):
        w=int(w*s); l.e(x+int(dx*s),g-hgt+dy,x+int(dx*s)+w,g-hgt+dy+int(w*.62),c2)
    for dx,dy,w in((-11,-8,9),(0,-12,10),(-7,-18,12)):
        l.e(x+int(dx*s),g-hgt+dy,x+int(dx*s)+w,g-hgt+dy+5,c1)
    l.out(base)
    p=base.load()
    for _ in range(26):
        a,b=x+random.randint(int(-12*s),int(14*s)),g-hgt+random.randint(-15,4)
        if 0<=a<base.width and p[a,b]==h(c2): p[a,b]=h(c3)
def truck(base,x,g):
    l=L(base.size); r=lambda a,b,c,d,k:l.r(x+a,g-44+b,x+c,g-44+d,k)
    r(0,8,50,34,'C4402F'); r(0,2,50,8,'2F6F73'); r(-2,0,52,2,'F2B23A')
    r(50,-2,60,4,'F2B23A'); r(50,4,66,14,'2F6F73'); r(53,12,66,20,'BFE0D0'); r(50,20,70,36,'C4402F'); r(50,12,53,20,'C4402F')
    r(66,28,71,31,'F2B23A'); r(0,34,70,37,'6B3A34')
    for i in range(0,50,8): r(i+1,3,i+3,5,'FFE9BF'); r(i+5,4,i+6,6,'F2B23A')
    for i in (3,19,35):
        r(i,11,i+12,31,'F2B23A'); r(i+1,12,i+11,30,'2F6F73')
        l.p([(x+i+6,g-44+14),(x+i+10,g-44+21),(x+i+6,g-44+28),(x+i+2,g-44+21)],'F08A4B'); r(i+5,19,i+7,23,'FFE9BF')
    r(54,23,66,25,'F2B23A'); r(56,28,60,32,'FFE9BF')
    for i in range(0,48,4): r(i,38,i,40,'F2B23A')
    for c in (10,24,60): l.e(x+c-6,g-12,x+c+6,g,'3B2036'); l.e(x+c-3,g-9,x+c+3,g-3,'F2B23A')
    l.out(base)
def stall(base,x,g):
    l=L(base.size); r=lambda a,b,c,d,k:l.r(x+a,g-40+b,x+c,g-40+d,k)
    r(2,10,4,40,'7A4630'); r(46,10,48,40,'7A4630'); r(5,12,45,40,'8E4F38'); r(8,14,42,24,'5A2F3A')
    for i in range(0,52,6): r(i-1,4,i+4,13,'C4402F' if (i//6)%2 else 'FFE9BF')
    r(2,25,48,29,'D9924E'); r(2,30,48,40,'2F6F73'); r(6,33,44,34,'F2B23A')
    r(12,19,18,24,'BFC7BF'); r(18,20,20,21,'BFC7BF'); r(14,17,16,18,'BFC7BF')
    for i in (25,30,35): r(i,21,i+2,24,'E9A23B')
    r(40,15,41,18,'F9D36B')
    l.out(base)
def fort(base,x,g):
    l=L(base.size); c,s='CF8A52','B4703F'
    l.r(x,g-34,x+86,g,c); l.r(x,g-12,x+86,g,s)
    for i in range(0,86,6): l.r(x+i,g-38,x+i+3,g-35,c)
    for cx,w,t in((-4,22,50),(40,18,46),(76,22,50)):
        l.p([(x+cx,g),(x+cx+3,g-t),(x+cx+w-3,g-t),(x+cx+w,g)],c); l.p([(x+cx+w//2+2,g),(x+cx+w//2+2,g-t),(x+cx+w-3,g-t),(x+cx+w,g)],s)
        for i in range(2,w-3,5): l.r(x+cx+i,g-t-3,x+cx+i+2,g-t-1,c)
    l.r(x+46,g-16,x+53,g,'5A2F3A'); l.r(x+47,g-18,x+52,g-16,'5A2F3A')
    for i in (14,24,32,62,70): l.r(x+i,g-25,x+i+1,g-21,'7A4630')
    l.out(base,h('7E4636'))
def camel(base,x,g):
    l=L(base.size); r=lambda a,b,c,d:l.r(x+a,g-24+b,x+c,g-24+d,'B87440')
    r(4,8,18,14); r(8,4,13,8); r(9,2,12,4)
    for i in (4,7,14,17): r(i,14,i+1,24)
    r(18,7,21,11); r(21,0,22,9); r(21,-2,26,0); r(2,9,3,14)
    l.r(x+8,g-20,x+13,g-17,'C4402F'); l.out(base,h('7E4636'))
def city(base,x0,g):
    l=L(base.size); cols=['C9737A','D98A72','B5616F','E0A07A']
    x=x0; i=0
    for w,t in((18,40),(14,56),(22,34),(16,66),(20,46),(13,74),(24,38),(17,54)):
        c=cols[i%4]; l.r(x,g-t,x+w-2,g,c)
        for yy in range(g-t+4,g-4,7):
            for xx in range(x+3,x+w-4,5): l.r(xx,yy,xx+1,yy+2,'F9D36B' if random.random()<.45 else '8E4A61')
        if i%2: l.r(x+3,g-t-5,x+7,g-t-1,'8E4A61')
        x+=w; i+=1
    l.out(base,h('8E4A61'))
def clock(base,x,g):
    l=L(base.size); c,s='EBC08A','C98F5F'
    l.r(x-22,g-24,x+36,g,c); l.r(x-22,g-27,x+36,g-25,s)
    for i in range(-18,34,9): l.r(x+i,g-17,x+i+4,g,'7A4630')
    l.r(x,g-66,x+14,g,c); l.r(x+10,g-66,x+14,g,s); l.r(x-2,g-68,x+16,g-66,s)
    l.p([(x,g-69),(x+7,g-82),(x+14,g-69)],'B5503F'); l.e(x+3,g-62,x+11,g-54,'FFF3D6'); l.r(x+7,g-61,x+7,g-58,'3B2036'); l.r(x+7,g-58,x+9,g-58,'3B2036')
    l.r(x+5,g-46,x+9,g-36,'7A4630'); l.out(base)
def boat(base,x,g):
    l=L(base.size); l.p([(x,g-5),(x+26,g-7),(x+22,g),(x+4,g)],'C4402F'); l.r(x+2,g-5,x+23,g-5,'F2B23A'); l.r(x+11,g-28,x+12,g-6,'7A4630'); l.p([(x+13,g-27),(x+24,g-9),(x+13,g-9)],'FFF3D6'); l.out(base)
def ground(base,g,top,road,edge,dots):
    d=ImageDraw.Draw(base); W,H=base.size
    d.rectangle((0,g-5,W,g-1),fill=h(top)); d.rectangle((0,g,W,H),fill=h(road)); d.rectangle((0,g,W,g),fill=h(edge))
    for x in range(0,W,3):
        if random.random()<.6: d.line((x,g-6-random.randint(0,1),x,g-5),fill=h(top))
    for _ in range(W//2):
        x=random.randint(0,W); y=random.randint(g+3,H); d.line((x,y,x+random.randint(0,4),y),fill=h(dots))
def changes(before,after):
    """Only the pixels of after that differ from before, on a clear background. Used for animation frames."""
    from PIL import ImageChops
    d=ImageChops.difference(before.convert('RGBA'),after.convert('RGBA')); m=Image.new('L',before.size,0)
    for c in d.split(): m=ImageChops.lighter(m,c)
    o=Image.new('RGBA',before.size,(0,0,0,0)); o.paste(after,(0,0),m.point(lambda v:255 if v else 0)); return o
