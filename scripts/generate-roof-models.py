from pathlib import Path
import math
out=Path(__file__).resolve().parents[1]/'public/assets/models'
out.mkdir(exist_ok=True)
class Mesh:
 def __init__(self): self.lines=['# RQC original illustrative mesh']; self.n=0
 def face(self,pts,mat='roof'):
  self.lines.append('usemtl '+mat)
  for p in pts:self.lines.append('v '+' '.join(f'{x:.5f}' for x in p))
  for i in range(1,len(pts)-1):self.lines.append(f'f {self.n+1} {self.n+i+1} {self.n+i+2}')
  self.n+=len(pts)
 def save(self,name): (out/(name+'.obj')).write_text('\n'.join(self.lines)+'\n')
def p(x,z,y):return (x,y,z)
A=p(-2,-1.5,0); B=p(2,-1.5,0); C=p(2,1.5,0); D=p(-2,1.5,0)
L=p(-2,0,1.25); R=p(2,0,1.25); l=p(-.9,0,1.25); r=p(.9,0,1.25)
hip=[[A,B,r,l],[B,C,r],[C,D,l,r],[D,A,l]]
a,b,c,d=[p(x,z,.8) for x,z in [(-1.45,-.9),(1.45,-.9),(1.45,.9),(-1.45,.9)]]
ga,gb,gc,gd=[p(x,z,.85) for x,z in [(-2,-.9),(2,-.9),(2,.9),(-2,.9)]]
shapes={'gable':[[A,B,R,L],[D,C,R,L]],'hip':hip,'flat':[[A,B,C,D]],'mansard':[[A,B,b,a],[B,C,c,b],[C,D,d,c],[D,A,a,d],[a,b,c,d]],'gambrel':[[A,B,gb,ga],[ga,gb,R,L],[L,R,gc,gd],[gd,gc,C,D]],'shed':[[A,B,p(2,1.5,1.05),p(-2,1.5,1.05)]],'butterfly':[[p(-2,-1.5,.9),p(2,-1.5,.9),p(2,0,.1),p(-2,0,.1)],[p(-2,0,.1),p(2,0,.1),p(2,1.5,.9),p(-2,1.5,.9)]],'dutch-gable':[[A,B,b,a],[B,C,c,b],[C,D,d,c],[D,A,a,d],[a,b,p(1.45,0,1.5),p(-1.45,0,1.5)],[d,c,p(1.45,0,1.5),p(-1.45,0,1.5)]],'combination':hip+[[p(-.65,1.5,.05),p(.65,1.5,.05),p(.65,2.5,.05),p(-.65,2.5,.05)]]}
for name,faces in shapes.items():
 m=Mesh()
 for f in faces:m.face(f)
 # close eaves and gable ends with walls from perimeter edges
 edges={}
 for f in faces:
  for u,v in zip(f,f[1:]+f[:1]):
   k=tuple(sorted((u,v))); edges[k]=edges.get(k,0)+1
 for (u,v),n in edges.items():
  if n==1:m.face([u,v,(v[0],-1.05,v[2]),(u[0],-1.05,u[2])],'wall')
 m.save(name)
profiles={'spanish-s-tile':(.22,1),'barrel-tile':(.32,2),'flat-tile':(.018,0),'double-roman':(.16,3),'french-tile':(.075,4),'medium-profile':(.11,1),'architectural':(.035,0),'three-tab':(.015,0),'designer':(.055,0),'tpo':(.008,0),'pvc':(.008,0),'modified-bitumen':(.018,0),'epdm':(.008,0),'standing-seam':(.12,5),'corrugated-panel':(.08,3),'metal-shingle':(.035,0),'traditional-slate':(.025,0),'textured-slate':(.05,0)}
for name,(height,mode) in profiles.items():
 m=Mesh(); membrane=name in ['tpo','pvc','modified-bitumen','epdm']; rows=3 if membrane else 4; cols=3 if membrane else 6
 for row in range(rows):
  for col in range(cols):
   w=3.6/cols; z=-1.25+row*2.5/rows; x=-1.8+col*w
   def h(t):
    if mode==0:return height
    if mode==1:return height*(.5+.5*math.sin(t*math.tau))
    if mode==2:return height*math.sin(t*math.pi)
    if mode==3:return height*(.5+.5*math.cos(t*math.tau*2))
    if mode==4:return height*(.35+.65*abs(math.sin(t*math.pi*2)))
    return height*max(0,1-min(t,1-t)*20)
   for i in range(16):
    t=i/16; u=(i+1)/16; xx=x+t*w*.97; xx2=x+u*w*.97; yy=h(t)+row*.035; yy2=h(u)+row*.035; zz=z+2.5/rows*.95
    m.face([(xx,yy,z),(xx2,yy2,z),(xx2,yy2+.08,zz),(xx,yy+.08,zz)])
    m.face([(xx,yy,z),(xx2,yy2,z),(xx2,-.035+row*.035,z),(xx,-.035+row*.035,z)])
 m.save(name)
