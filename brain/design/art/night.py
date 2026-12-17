"""Draws the campfire scene for the contact section."""
from lib import *

W,H=560,150; G=124
n=Image.new('RGBA',(W,H)); sky(n,['3A2145','3A2145','4C2A52','6A3858'],10,118); d=ImageDraw.Draw(n); p=n.load()
for _ in range(110):
    x,y=random.randint(0,W-1),random.randint(0,78); p[x,y]=h(random.choice(['F9D36B','FFE9BF','A9748A']))
d.ellipse((420,18,446,44),fill=h('FFE9BF')); d.ellipse((413,14,438,40),fill=h('3A2145'))
for x in range(W):
    y=int(100-8*math.sin(x/48)-4*math.sin(x/17))
    for yy in range(y,G): p[x,yy]=h('52305A')
for cx,r,c in((282,40,'6A3A52'),(282,28,'8A4A4C')):
    for x in range(cx-r*2,cx+r*2):
        for y in range(G-r,G):
            q=((x-cx)/(r*2))**2+((y-G)/r)**2
            if q<1 and (1-q)*1.6>(BAY[y%4][x%4]+.5)/16: p[x,y]=h(c)
ground(n,G,'3F5A46','4A2C40','2C1830','613A4C')
tree(n,110,G-1,48,'5C7F55','3F6048','2F4A3E',1.6); tree(n,470,G-1,40,'5C7F55','3F6048','2F4A3E',1.3)
def flame(n,outer,inner):
    l=L(n.size); l.r(270,G+5,294,G+7,'7A4630'); l.r(274,G+2,290,G+4,'9A5A33')
    pts=lambda v:[(v[k],G-v[k+1]) for k in range(0,len(v),2)]
    l.p([(273,G+3),*pts(outer),(292,G+3)],'F08A4B'); l.p([(277,G+3),*pts(inner),(288,G+3)],'F9D36B'); l.r(281,G-2,284,G+3,'FFF3C9'); l.out(n)
back=n.copy()
flame(n,(276,10,280,5,283,18,287,6,290,9),(280,5,283,10,287,2))
for i,(o,c) in enumerate((((275,7,279,8,281,16,286,9,290,5),(279,3,282,8,286,4)),((277,12,281,6,285,15,287,8,290,12),(281,4,284,9,287,1)))):
    f=back.copy(); flame(f,o,c); f=changes(n,f); f.resize((W*4,H*4),0).save(OUT/f'campfire-{i+2}.png',optimize=True)
# sleeping dog
l=L(n.size); x,g=312,G+10
l.e(x,g-11,x+24,g,'D9924E'); l.r(x+6,g-1,x+22,g,'FFE9BF'); l.e(x+16,g-9,x+28,g,'D9924E'); l.r(x+25,g-4,x+30,g-1,'FFE9BF'); l.r(x+18,g-10,x+20,g-5,'A9622F'); l.r(x-3,g-5,x+2,g-2,'D9924E'); l.r(x+6,g-10,x+12,g-8,'A9622F'); l.r(x+15,g-8,x+17,g-2,'2F6F73'); l.out(n)
d=ImageDraw.Draw(n); d.line((x+23,g-5,x+24,g-5),fill=K); n.load()[x+30,g-4]=K
# dev sitting
l=L(n.size); x,g=238,G+9
l.r(x-2,g-5,x+12,g,'7A4630'); l.r(x,g-21,x+9,g-5,'34405E'); l.r(x+4,g-9,x+18,g-5,'6A7FA0'); l.r(x+15,g-5,x+18,g,'6A7FA0'); l.r(x+15,g-1,x+21,g,'FFE9BF'); l.r(x+5,g-16,x+15,g-14,'465478'); l.r(x+15,g-17,x+17,g-14,'D69A6A'); l.r(x+17,g-19,x+20,g-15,'E9A23B')
l.r(x+1,g-30,x+9,g-22,'D69A6A'); l.r(x,g-32,x+9,g-29,'4A2A2A'); l.r(x,g-29,x+2,g-26,'4A2A2A'); l.out(n); n.load()[x+7,g-27]=K
n.resize((W*4,H*4),0).convert('RGB').quantize(64).save(OUT/'campfire.png', optimize=True)
