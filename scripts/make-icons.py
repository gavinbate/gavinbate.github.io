# Makes the isometric line icons in src/assets/icons. Run from the project folder: python3 scripts/make-icons.py
# Isometric line icons: simple solids, projected isometric, painter's order with filled faces so back lines hide.
import math, os
C30, S30 = math.cos(math.pi/6), 0.5
def P(p): x,y,z = p; return ((x - z)*C30, (x + z)*S30 - y)
def depth(f): return sum(x+y+z for x,y,z in f)/len(f)
def normal(f):
    a,b,c = f[0], f[1], f[2]
    u=[b[i]-a[i] for i in range(3)]; v=[c[i]-a[i] for i in range(3)]
    return (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
def box(x0,y0,z0,x1,y1,z1):
    v=lambda x,y,z:(x,y,z)
    return [[v(x0,y0,z0),v(x0,y1,z0),v(x1,y1,z0),v(x1,y0,z0)],[v(x0,y0,z1),v(x1,y0,z1),v(x1,y1,z1),v(x0,y1,z1)],
            [v(x0,y0,z0),v(x1,y0,z0),v(x1,y0,z1),v(x0,y0,z1)],[v(x0,y1,z0),v(x0,y1,z1),v(x1,y1,z1),v(x1,y1,z0)],
            [v(x0,y0,z0),v(x0,y0,z1),v(x0,y1,z1),v(x0,y1,z0)],[v(x1,y0,z0),v(x1,y1,z0),v(x1,y1,z1),v(x1,y0,z1)]]
class Sm(list): pass
def prism(ring, y0, y1, smooth=False):  # ring: list of (x,z), counter-clockwise seen from above
    fs=[[(x,y1,z) for x,z in ring], [(x,y0,z) for x,z in reversed(ring)]]
    n=len(ring)
    for i in range(n):
        (a,b),(c,d)=ring[i],ring[(i+1)%n]
        fs.append(Sm([(a,y0,b),(c,y0,d),(c,y1,d),(a,y1,b)]) if smooth else [(a,y0,b),(c,y0,d),(c,y1,d),(a,y1,b)])
    return fs
def cone(r, y0, y1, n=16, down=False):
    ring=[(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n)) for i in range(n)]
    tip=(0,y1,0); fs=[]
    for i in range(n):
        (a,b),(c,d)=ring[i],ring[(i+1)%n]
        fs.append(Sm([(a,y0,b),(c,y0,d),tip] if not down else [(c,y0,d),(a,y0,b),tip]))
    fs.append([(x,y0,z) for x,z in (reversed(ring) if not down else ring)])
    return fs
def circ(r,n=16,ph=0): return [(r*math.cos(2*math.pi*i/n+ph), r*math.sin(2*math.pi*i/n+ph)) for i in range(n)]
def fix(fs):  # orient each face outward from the solid's centre
    out=[]
    cx=[sum(p[i] for f in fs for p in f)/sum(len(f) for f in fs) for i in range(3)]
    for f in fs:
        n=normal(f); c=[sum(p[i] for p in f)/len(f) for i in range(3)]
        g=f if sum(n[i]*(c[i]-cx[i]) for i in range(3))>=0 else f[::-1]
        out.append(Sm(g) if isinstance(f,Sm) else list(g))
    return out
def svg(solids, name):
    faces=[]
    for s in solids: faces+=fix(s)
    vis=[f for f in faces if sum(normal(f))>1e-9]
    vis.sort(key=depth)
    pts=[P(p) for f in vis for p in f]
    xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
    pad=0.08; x0,x1,y0,y1=min(xs)-pad,max(xs)+pad,min(ys)-pad,max(ys)+pad
    key=lambda a,b: tuple(sorted([tuple(round(v,4) for v in a), tuple(round(v,4) for v in b)]))
    sm={}
    for f in vis:
        if isinstance(f,Sm):
            for i in range(len(f)): sm[key(f[i],f[(i+1)%len(f)])]=sm.get(key(f[i],f[(i+1)%len(f)]),0)+1
    q=lambda p: f'{P(p)[0]:.3f},{P(p)[1]:.3f}'
    body=''
    for f in vis:
        body+='<path stroke="none" d="M'+' L'.join(q(p) for p in f)+'Z"/>'
        for i in range(len(f)):
            a,b=f[i],f[(i+1)%len(f)]
            if isinstance(f,Sm) and sm.get(key(a,b),0)>=2: continue
            body+=f'<path fill="none" d="M{q(a)} L{q(b)}"/>'
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.3f} {y0:.3f} {x1-x0:.3f} {y1-y0:.3f}" fill="var(--ifill,#fff)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"><g vector-effect="non-scaling-stroke">{body}</g></svg>'
    s=s.replace('<path ','<path vector-effect="non-scaling-stroke" ')
    open(f'src/assets/icons/{name}.svg','w').write(s)
# rocket: body, nose, three fins
R=0.42
rocket=[prism(circ(R,24),0,2.2,True), cone(R,2.2,3.1,24)]
for k in range(3):
    a=2*math.pi*k/3+0.3; t=0.07; ca,sa=math.cos(a),math.sin(a)
    px,pz=-sa*t,ca*t
    fin=[(R*ca+px,0,R*sa+pz),(1.05*ca+px,-0.3,1.05*sa+pz),(1.05*ca+px,0.3,1.05*sa+pz),(R*ca+px,1.0,R*sa+pz)]
    fin2=[(x-2*px,y,z-2*pz) for x,y,z in fin]
    rocket.append([fin,list(reversed(fin2))]+[[fin[i],fin2[i],fin2[(i+1)%4],fin[(i+1)%4]] for i in range(4)])
svg(rocket,'rocket')
# pencil (graphic design): hexagonal prism and a cone tip, standing
svg([prism(circ(0.42,6),0.8,3.0), cone(0.42,0.8,0.0,6,True)],'pencil')
# gear (robotics): flat extruded gear with a hole look (hub)
ring=[]
n=8
for i in range(n):
    for j,(r,da) in enumerate([(0.9,-0.18),(1.25,-0.12),(1.25,0.12),(0.9,0.18)]):
        a=2*math.pi*i/n+da; ring.append((r*math.cos(a),r*math.sin(a)))
svg([prism(ring,0,0.4), prism(circ(0.38,24),0.4,0.55,True)],'gear')
# satellite (space systems): body cube and two flat solar panels
svg([box(-0.4,0,-0.4,0.4,0.8,0.4), box(-2.0,0.32,-0.3,-0.5,0.42,0.3), box(0.5,0.32,-0.3,2.0,0.42,0.3), box(-0.5,0.34,-0.05,-0.4,0.40,0.05), box(0.4,0.34,-0.05,0.5,0.40,0.05)],'satellite')
# about: an ID card lying flat, with a round photo and two text bars on top
def disc(cx,cz,r,y0,y1): return prism([(cx+x,cz+z) for x,z in circ(r,24)],y0,y1,True)
svg([box(-1.0,0,-0.65,1.0,0.12,0.65), disc(-0.45,-0.05,0.3,0.12,0.17), box(0.05,0.12,-0.3,0.75,0.16,-0.18), box(0.05,0.12,0.0,0.6,0.16,0.12)],'card')
