const MT = {matte: 0, sand: 1, glow: 2, metal: 3, cloth: 4, water: 5, wood: 6, mud: 7, leaf: 8, paint: 9, skin: 10, road: 11, tile: 12, rock: 13, plume: 14, check: 15, grass: 16, glass: 17, rug: 18}
const LAND_HEAD = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DArrayShadow;\n"
const LAND_AIR = `
uniform vec3 SD,SC,ZN,HZ,GR;uniform vec4 AIR;uniform float T;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.11);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,w=.5;for(int i=0;i<4;i++){s+=n2(p)*w;p=mat2(1.6,1.2,-1.2,1.6)*p;w*=.5;}return s;}
vec3 air(vec3 d){float h=max(d.y,0.),s=max(dot(d,SD),0.);vec3 c=mix(HZ,ZN,1.-exp(-h*3.6));
c+=SC*(pow(s,5.)*.035+pow(s,40.)*.09)*AIR.w;return d.y<0.?mix(c,HZ,.5):c;}`
const LAND_VS = LAND_HEAD + `
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 c;layout(location=3)in mat4 M;layout(location=7)in vec4 K;
uniform mat4 VP;uniform float T,WIND;out vec3 P,N,L;out vec4 C,Q;flat out int G;
void main(){vec3 s=vec3(dot(M[0].xyz,M[0].xyz),dot(M[1].xyz,M[1].xyz),dot(M[2].xyz,M[2].xyz));vec4 w=M*vec4(p,1);
int m=int(c.w+.5);G=m;if(m==8||m==16){float a=m==8?clamp(p.y*.16,0.,1.):p.y*.5;w.x+=sin(T*1.3+w.x*.4+w.z*.3+p.y)*.09*a*WIND;w.z+=cos(T*1.1+w.x*.3)*.07*a*WIND;}
P=w.xyz;N=mat3(M)*(n/max(s,vec3(1e-6)));L=p;C=c;Q=K;gl_Position=VP*w;}`
const LAND_FS = LAND_HEAD + LAND_AIR + `
in vec3 P,N,L;in vec4 C,Q;flat in int G;out vec4 o;
uniform vec3 E,AM,GB;uniform mat4 SM[2];uniform sampler2DArrayShadow SH;uniform vec4 LP[14],LC[14],LD[14];uniform int LN;uniform vec4 FOG;uniform vec3 RIM;
float sh(vec3 n){vec3 q;for(int k=0;k<2;k++){vec4 a=SM[k]*vec4(P+n*(k==0?.03:.16),1);q=a.xyz*.5+.5;vec2 m=abs(q.xy-.5);if(max(m.x,m.y)<.485&&q.z<1.){
float s=0.;float tx=1./2048.;for(int i=0;i<3;i++)for(int j=0;j<3;j++)s+=texture(SH,vec4(q.xy+vec2(i-1,j-1)*tx*1.25,float(k),q.z-(k==0?.0006:.0009)));s/=9.;
return k==1?mix(s,1.,smoothstep(.40,.485,max(m.x,m.y))):s;}}return 1.;}
void main(){int m=G;vec3 n=normalize(N),v=normalize(E-P),a=pow(max(C.rgb*Q.rgb,vec3(0)),vec3(2.2));if((m==8||m==16||m==4||m==14)&&dot(n,v)<-.05)n=-n;
float r=.82,f0=.035,mt=0.,wrap=0.,em=0.,d=length(E-P),near=1.-smoothstep(12.,60.,d);
if(m==1){float w=fb(P.xz*.07),g=n2(P.xz*18.);a*=.86+.26*w+.05*(g-.5)*near;float k=1.-smoothstep(8.,42.,d);vec2 q=P.xz+vec2(fb(P.xz*.35),fb(P.zx*.31))*3.2;float ph=dot(q,vec2(.83,.56))*7.;n=normalize(n+vec3(.83,0,.56)*cos(ph)*.17*k*smoothstep(.25,.6,w)*step(.6,n.y));float gl=h1(floor(P.xz*90.));r=.9;em=step(.9985,gl)*near*.5*max(dot(n,SD),0.);}
else if(m==2){o=vec4(a*(1.+Q.w*6.),1);vec3 q=-v;float f=1.-exp(-d*FOG.x);o.rgb=mix(o.rgb,air(q),f*.7);return;}
else if(m==3){r=.34;f0=.5;mt=.85;}
else if(m==4){float w=sin(L.x*420.)*sin(L.y*420.)*.5+.5;a*=.94+.1*w*near;r=.95;wrap=.25;}
else if(m==6){float g=fb(vec2(L.x*3.+L.z*3.,L.y*3.)*vec2(1.,7.)),g2=n2(vec2(L.x*40.+L.y*4.,L.z*40.));a*=.72+.5*g+.1*g2*near;r=.62;}
else if(m==7){float g=fb(P.xz*1.7+P.y*2.1),g2=n2(vec2(P.x+P.z,P.y)*26.);a*=.84+.28*g+.07*(g2-.5)*near;r=.96;}
else if(m==8){wrap=.45;r=.7;a*=.85+.3*n2(P.xz*2.);}
else if(m==9){r=.22;f0=.06;}
else if(m==10){wrap=.35;r=.55;}
else if(m==11){float g=n2(P.xz*34.),w=fb(P.xz*.5);a*=.82+.26*g*near+.22*(w-.4);r=.85;}
else if(m==13){float g=fb(vec2(P.x*.35+P.z*.3,P.y*2.6+fb(P.xz*.3)*1.6)),g2=fb(P.xz*1.3+P.y);a*=.62+.62*g+.18*(g2-.4);n=normalize(n+vec3(g2-.5,g-.5,g2-.5)*.35);r=.95;}
else if(m==14){float g=sin(L.z*46.+abs(L.x)*9.)*.5+.5;a*=.82+.22*g;r=.8;wrap=.2;}
else if(m==15){vec2 q=vec2(atan(L.x,L.z)*.16,L.y)*95.;float k=step(.1,sin(q.x+q.y))*step(.1,sin(q.x-q.y));a=mix(vec3(.88,.86,.82),a,k*near+.4*(1.-near));r=.95;wrap=.25;}
else if(m==16){wrap=.6;a*=.7+.5*clamp(L.y*1.6,0.,1.);r=.8;}
else if(m==17){r=.1;f0=.045;}
else if(m==18){vec2 q=L.xz*9.;float k=abs(fract(q.x)-.5)+abs(fract(q.y)-.5);a*=mix(.62,1.12,step(.33,k))*(.93+.1*sin(L.x*300.)*near);r=.97;}
if(m==12){vec2 q=abs(fract(P.xz)-.5);float w=fwidth(P.x)+fwidth(P.z),g=smoothstep(.485-w,.492,max(q.x,q.y))*(1.-smoothstep(.05,.3,w));a*=mix(.93+.12*n2(floor(P.xz)*3.7),.6,g);r=mix(.38,.9,g);f0=.05;}
vec3 l=SD,hh=normalize(l+v);float s=sh(n),nl=dot(n,l),di=clamp((nl+wrap)/(1.+wrap),0.,1.),nv=max(dot(n,v),.001);
if(m==5){vec2 q=P.xz;float t=T*.6;float k=1./(1.+d*.03);n=normalize(vec3((fb(q*.7+t)-fb(q*.7+vec2(.2,0)+t))*2.2*k+(n2(q*3.-t*1.7)-.5)*.10*k,1,(fb(q*.7-t*.8+9.)-fb(q*.7+vec2(0,.2)-t*.8+9.))*2.2*k+(n2(q*3.3+t*1.4)-.5)*.10*k));
float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 rf=reflect(-v,n);rf.y=abs(rf.y);vec3 c=a*(AM*1.1+SC*max(l.y,0.)*.32*(.5+.5*s));c=mix(c,air(rf),f);float sp=pow(max(dot(rf,l),0.),380.)*5.+pow(max(dot(rf,l),0.),50.)*.12;c+=SC*sp*s;
for(int i=0;i<LN;i++){vec3 x=LP[i].xyz-P;float e=length(x);x/=e;float at=max(1.-e/LP[i].w,0.);c+=LC[i].rgb*(pow(max(dot(rf,x),0.),60.)*2.+.04)*at*at;}
float fg=1.-exp(-d*FOG.x);o=vec4(mix(c,air(-v),fg),1);return;}
vec3 c=a*(1.-mt)*(SC*di*s+mix(GB,AM,n.y*.5+.5)*(1.-.25*mt));
float al=r*r,nh=max(dot(n,hh),0.),dd=nh*nh*(al*al-1.)+1.,D=al*al/(3.14159*dd*dd),vh=max(dot(v,hh),0.),F=f0+(1.-f0)*pow(1.-vh,5.);vec3 sc=mix(vec3(F),a*F*2.,mt);
c+=SC*sc*min(D,40.)*max(nl,0.)*s*.3;
vec3 rf=reflect(-v,n);float fr=f0+(max(1.-r,f0)-f0)*pow(1.-nv,5.);if(r<.5){vec3 e=rf.y>0.?air(rf):mix(HZ,GB,.6);c+=e*mix(vec3(fr),a*.9,mt)*(1.-r*1.2);}
c+=RIM*pow(1.-nv,3.)*(.35+.65*max(n.y,0.))*a*1.4;
if(m==8||m==16)c+=a*SC*pow(max(dot(-v,l),0.),3.)*.5*s;
for(int i=0;i<LN;i++){vec3 x=LP[i].xyz-P;float e=length(x);if(e>LP[i].w)continue;x/=e;float at=1.-e/LP[i].w;at*=at/(1.+e*e*.12);if(LD[i].w>0.)at*=smoothstep(LD[i].w,mix(LD[i].w,1.,.45),dot(-x,LD[i].xyz));float q=clamp((dot(n,x)+wrap*.6)/(1.+wrap*.6),0.,1.);vec3 h=normalize(x+v);c+=LC[i].rgb*at*(a*(1.-mt)*q+pow(max(dot(n,h),0.),mix(90.,12.,r))*q*mix(.5,.04,r));}
c+=a*Q.w+em*SC;float fg=1.-exp(-d*FOG.x*(1.+FOG.y*exp(-max(P.y,0.)*FOG.z)));o=vec4(mix(c,air(-v),clamp(fg,0.,1.)),1);}`
const LAND_QUAD = LAND_HEAD + "out vec2 v;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=p*.5+.5;gl_Position=vec4(p,1,1);}"
const LAND_SKY = LAND_HEAD + LAND_AIR + `
in vec2 v;out vec4 o;uniform mat4 IV;uniform vec3 E;uniform vec4 CL;
void main(){vec4 a=IV*vec4(v*2.-1.,1,1);vec3 d=normalize(a.xyz/a.w-E),c=air(d);float s=dot(d,SD);
if(AIR.y>0.&&d.y>0.){vec2 q=d.xz/(d.y+.35)*70.;vec2 i=floor(q);float k=h1(i);vec2 f=fract(q)-.5-(vec2(h1(i+3.),h1(i+7.))-.5)*.7;c+=step(.955,k)*smoothstep(.11,.0,length(f))*AIR.y*(.5+.5*sin(T*2.+k*90.))*vec3(1.,.93,.82)*smoothstep(0.,.25,d.y)*(k>.99?2.2:.9);
float b=fb(d.xz/(d.y+.3)*2.+vec2(3.,d.x*2.));c+=vec3(.35,.28,.5)*pow(max(1.-abs(d.x*.8+d.z*.5-.1)*1.7,0.),2.)*b*AIR.y*.14;}
c+=SC*(smoothstep(AIR.x,AIR.x+.00025,s)*AIR.z);
if(CL.x>0.&&d.y>.015){vec2 q=d.xz/(d.y+.12)*1.25+vec2(T*.006,0);float e=fb(q*1.1+CL.w),k=smoothstep(1.-CL.x,1.-CL.x+.36,e+fb(q*3.7)*.25-.02);float l=fb(q*1.1+CL.w+SD.xz*.18);vec3 w=mix(HZ*.85+SC*.10,HZ*.45+SC*(.16+.35*pow(max(s,0.),6.))+ZN*.3,clamp(.5+(e-l)*3.2,0.,1.));c=mix(c,w,k*CL.y*smoothstep(.015,.22,d.y));}
o=vec4(c,1);}`
const LAND_PV = LAND_HEAD + "layout(location=0)in vec4 a;layout(location=1)in vec4 c;uniform mat4 VP;uniform vec3 R,U;out vec2 q;out vec4 C;void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;C=c;gl_Position=VP*vec4(a.xyz+(R*q.x+U*q.y)*a.w,1);}"
const LAND_PF = LAND_HEAD + "in vec2 q;in vec4 C;out vec4 o;void main(){float k=smoothstep(1.,0.,length(q));k*=k*(3.-2.*k);o=vec4(C.rgb*k,C.a*k);}"
const LAND_AO = LAND_HEAD + `in vec2 v;out vec4 o;uniform sampler2D Z;uniform vec4 J;
float lz(vec2 u){float z=texture(Z,u).r;return J.z*J.w/(J.w-z*(J.w-J.z));}vec3 vp(vec2 u){float z=lz(u);return vec3((u*2.-1.)*J.xy*z,z);}
void main(){vec3 p=vp(v);if(p.z>90.){o=vec4(1);return;}vec2 e=1./vec2(textureSize(Z,0));vec3 a=vp(v+vec2(e.x,0))-p,b=p-vp(v-vec2(e.x,0)),c=vp(v+vec2(0,e.y))-p,d=p-vp(v-vec2(0,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
float g=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,s=0.,R=clamp(p.z*.06,.22,1.1);for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,q=g+float(i)*2.4;vec2 u=v+vec2(cos(q),sin(q))*t*R/(p.z*J.xy)*.5;vec3 w=vp(u)-p;float l=length(w)+1e-5;s+=max(dot(w/l,n)-.12,0.)*(1.-smoothstep(R*.3,R*1.6,l));}
o=vec4(clamp(1.-s/12.*2.1,0.,1.));}`
const LAND_BOX = LAND_HEAD + "in vec2 v;out vec4 o;uniform sampler2D A;uniform vec4 D;void main(){vec4 c=vec4(0);for(int i=-2;i<=2;i++)c+=texture(A,v+D.xy*float(i))*(i==0?.3:abs(i)==1?.23:.12);if(D.z>0.){float l=max(c.r,max(c.g,c.b));c.rgb=min(c.rgb*smoothstep(D.z,D.z*2.2,l),vec3(14));}o=c;}"
const LAND_RAY = LAND_HEAD + "in vec2 v;out vec4 o;uniform sampler2D A,Z;uniform vec4 S;void main(){vec2 d=(S.xy-v)/22.;vec2 u=v+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))));vec3 c=vec3(0);float w=1.;for(int i=0;i<22;i++){c+=step(.99999,texture(Z,u).r)*min(texture(A,u).rgb,vec3(3))*w;w*=.94;u+=d;}o=vec4(c/22.*S.z*(1.-smoothstep(.1,1.1,length((S.xy-v)*vec2(1.6,1)))),1);}"
const LAND_OUT = LAND_HEAD + `in vec2 v;out vec4 o;uniform sampler2D A,B,B2,O,R;uniform vec4 X;uniform vec2 F;
vec3 tm(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(A,v).rgb*mix(1.,texture(O,v).r,F.x);c+=texture(B,v).rgb*.10+texture(B2,v).rgb*.16+texture(R,v).rgb;c*=X.x;c=pow(tm(c),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,X.y);c=mix(c,c*c*(3.-2.*c),X.z);vec2 q=v-.5;c*=1.-dot(q,q)*X.w;c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/200.;o=vec4(c*F.y,1);}`
