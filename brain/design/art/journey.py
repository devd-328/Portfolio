"""Draws the Umerkot to Karachi panorama for the About page."""
from lib import *

W,H=560,170; G=150
im=Image.new('RGBA',(W,H)); sky(im,['F9CF6B','F9CF6B','F8BC62','F4A25C','EE8A5E'],0,128)
d=ImageDraw.Draw(im); d.ellipse((318,56,372,110),fill=h('FFE9A8')); d.ellipse((323,61,367,105),fill=h('FFF3C9'))
for x,y,w in((60,34,40),(210,22,54),(420,30,46),(505,58,34),(140,62,30)):
    for k,(o,q) in enumerate(((4,w-10),(0,w),(6,w-4))): d.rectangle((x+o,y+k*2,x+q,y+k*2+1),fill=h('FFE3A0' if k<2 else 'FBD283'))
p=im.load()
for x in range(W):   # far hills to flat coast
    t=max(0,1-x/400); y=int(112-18*t-8*math.sin(x/34)*t-4*math.sin(x/13)*t)
    for yy in range(y,G): p[x,yy]=h('E39A66')
for x in range(0,330):
    t=max(0,1-x/320); y=int(134-18*t-7*math.sin(x/27+1)*t**.5)
    for yy in range(y,G): p[x,yy]=h('DE8A4F') if yy>y+1 else h('F2B26A')
d.rectangle((452,118,W,G),fill=h('4E8C8A'))
for _ in range(90):
    x=random.randint(452,W);y=random.randint(120,G-6); d.line((x,y,x+random.randint(2,7),y),fill=h(random.choice(['78AFA0','F4C77F','3F7677'])))
fort(im,22,128); camel(im,134,141); city(im,330,146); clock(im,418,146); boat(im,505,136)
tree(im,8,146,26,'7FA05A','54803F','3D6238'); tree(im,196,148,52,'8DAE5C','5C8746','41683B',1.7)
ground(im,G,'5C8746','8C5A4A','6B3F3D','A5705A')
stall(im,212,G); truck(im,352,G+9); dev(im,287,G+11); dog(im,308,G+11)
im.resize((W*4,H*4),0).convert('RGB').quantize(64).save(OUT/'journey.png', optimize=True)
