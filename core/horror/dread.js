const MAT = {wall: 0, floor: 1, tile: 2, ceil: 3, wood: 4, paint: 5, rust: 6, cloth: 7, concrete: 8, sand: 9, skin: 10, plastic: 11, steel: 12, paper: 13, rug: 14}
const GLSL_HEAD = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DArrayShadow;precision highp sampler2DShadow;\n"
const FULL_VS = GLSL_HEAD + "out vec2 v;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=p*.5+.5;gl_Position=vec4(p,0,1);}"
const BAKE_FS = GLSL_HEAD + `
in vec2 v;layout(location=0)out vec4 a;layout(location=1)out vec4 b;uniform int K;
float H(vec2 p){p=fract(p*vec2(.1031,.1030)+.11);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.);}
float N(vec2 p,float r){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
return mix(mix(H(mod(i,r)),H(mod(i+vec2(1,0),r)),f.x),mix(H(mod(i+vec2(0,1),r)),H(mod(i+vec2(1,1),r)),f.x),f.y);}
float F(vec2 u,float r){float s=0.,w=.5;for(int i=0;i<5;i++){s+=N(u*r,r)*w;r*=2.;w*=.5;}return s;}
float G(vec2 u,vec2 r){vec2 p=u*r;vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
return mix(mix(H(mod(i,r)),H(mod(i+vec2(1,0),r)),f.x),mix(H(mod(i+vec2(0,1),r)),H(mod(i+vec2(1,1),r)),f.x),f.y);}
vec3 W(vec2 u,float r){vec2 p=u*r,i=floor(p);float d=9.,e=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y),q=mod(c,r);vec2 o=c+vec2(H(q),H(q+7.3));float l=length(o-p);if(l<d){e=d;d=l;id=H(q+3.1);}else e=min(e,l);}return vec3(d,e-d,id);}
struct M{vec3 c;float r;float h;float m;};
M mat(vec2 u){
M o=M(vec3(.5),.8,.5,0.);float f=F(u,6.),g=F(u+.37,24.),n=N(u*200.,200.);
if(K==0){float k=W(u+.06*vec2(f,g),5.).y;float cr=0.;float pe=0.;
o.c=mix(vec3(.80)*(.86+.2*f),vec3(.52,.49,.44)*(.7+.5*g),pe);o.c*=1.-.65*cr;o.r=mix(.62,.93,pe)+.1*g;o.h=.6+.06*g+.02*n-.22*pe-.3*cr;}
else if(K==1){vec2 t=fract(u*4.),q=min(t,1.-t);float j=smoothstep(.0,.014,min(q.x,q.y));vec3 w=W(u,46.),w2=W(u+.31,90.);
vec3 c=mix(vec3(.60,.59,.55),vec3(.34,.33,.31),step(.72,w.z));c=mix(c,vec3(.42,.24,.18),step(.93,w2.z)*.8);c=mix(vec3(.64,.62,.57),c,smoothstep(.05,.12,w.y));c*=.82+.3*H(floor(u*4.)+2.);
o.c=mix(vec3(.12),c,j)*(.8+.3*f);o.r=mix(.9,.24+.45*smoothstep(.4,.75,f)+.1*n,j);o.h=.5*j+.02*f+.5-.02*H(floor(u*4.));}
else if(K==2){vec2 t=fract(u*8.),q=min(t,1.-t);float e=min(q.x,q.y),j=smoothstep(.02,.06,e),id=H(floor(u*8.)+5.);
o.c=mix(vec3(.26,.24,.2)*(.6+g*.6),vec3(.80,.83,.80)*(.86+.16*id),j)*(.86+.2*f);float cr=step(.9,id)*smoothstep(.03,.0,W(u,12.).y);o.c*=1.-.6*cr;o.r=mix(.95,.16+.2*g,j);o.h=.4+.3*smoothstep(.015,.1,e)+.05*id-.15*cr;}
else if(K==3){vec2 t=fract(u*2.),q=min(t,1.-t);float j=smoothstep(.006,.02,min(q.x,q.y));vec3 w=W(u,60.);float st=smoothstep(.56,.7,F(u+.5,3.));
o.c=mix(vec3(.5),vec3(.74,.73,.69),j);o.c*=1.-.5*smoothstep(.22,.1,w.x)*step(.4,w.z)*j;o.c=mix(o.c,vec3(.36,.25,.13),st*.75*(.5+f));o.r=.95;o.h=.5+.2*j-.2*smoothstep(.25,.1,w.x)*step(.4,w.z);}
else if(K==4){float a0=G(u+vec2(0,f*.02),vec2(40.,3.)),r=G(u+vec2(f*.03,0),vec2(160.,6.)),b0=sin((u.x*9.+f*1.6+a0*.5)*6.2832);
o.c=mix(vec3(.23,.12,.06),vec3(.42,.25,.13),.5+.35*b0+.3*(a0-.5))*(.72+.5*r);float s=smoothstep(.985,1.,G(u.yx,vec2(3.,200.)));o.c+=.12*s;o.r=.42+.25*r+.2*f;o.h=.5+.1*r+.03*b0-.1*s;}
else if(K==5){float ch=smoothstep(.66,.69,F(u+.13,9.)),s=smoothstep(.97,1.,G(u,vec2(3.,240.)))+smoothstep(.98,1.,G(u.yx,vec2(2.,200.)));
o.c=mix(vec3(.82)*(.88+.18*f),vec3(.27,.14,.08)*(.5+g),ch);o.c=mix(o.c,vec3(.45),clamp(s,0.,1.)*.4);o.r=mix(.38+.2*g,.9,ch);o.h=.6+.02*g-.14*ch-.04*s;o.m=.0;}
else if(K==6){o.c=mix(vec3(.34,.15,.06),vec3(.12,.07,.05),smoothstep(.35,.65,f))*(.5+g)+vec3(.2,.1,.02)*smoothstep(.6,.8,g);o.r=.75+.25*g;o.h=.5+.35*g+.1*n;o.m=.35;}
else if(K==7){vec2 t=u*230.;float w=sin(t.x*6.2832)*sin(t.y*6.2832);float s=.5+.5*sin(t.x*6.2832+3.1416*step(.5,fract(t.y*.5)));o.c=vec3(.78)*(.8+.07*s+.2*f-.12*g);o.r=.97;o.h=.5+.05*s*w+.5*f;}
else if(K==8){vec3 w=W(u,26.);float cr=smoothstep(.02,.0,W(u+.05*f,4.).y)*step(.45,f);float pit=smoothstep(.16,.06,w.x)*step(.6,w.z);
o.c=vec3(.47,.45,.42)*(.62+.45*f+.25*g)*(1.-.5*pit)*(1.-.6*cr);o.r=.88+.1*g;o.h=.5+.1*g+.1*f-.25*pit-.35*cr+.03*n;}
else if(K==9){float w=sin((u.y*14.+f*2.2)*6.2832)*.5+.5;o.c=vec3(.60,.42,.26)*(.66+.4*f+.16*g+.1*n);o.c*=1.-.45*step(.93,W(u,50.).z)*smoothstep(.4,.2,W(u,50.).x);o.r=.97;o.h=.4+.12*w*f+.12*g+.06*n;}
else if(K==10){o.c=vec3(.60,.49,.42)*(.84+.2*f+.1*g);o.c=mix(o.c,vec3(.48,.33,.30),.35*smoothstep(.5,.7,F(u+.8,12.)));o.r=.52+.15*g;o.h=.5+.06*g+.1*f;}
else if(K==11){o.c=vec3(.8)*(.93+.1*f);o.c*=1.-.3*smoothstep(.5,.75,f)*g;o.r=.4+.3*f;o.h=.5+.05*n+.02*g;}
else if(K==12){float s=G(u,vec2(2.,300.));o.c=vec3(.56,.57,.58)*(.75+.3*s)*(.8+.3*f);float r=smoothstep(.62,.72,f);o.c=mix(o.c,vec3(.25,.13,.07),r*.8);o.r=.26+.25*s+.4*r;o.h=.5+.06*s+.1*r*g;o.m=1.-r;}
else if(K==13){float l=step(.55,fract(u.y*22.))*step(.09,u.x)*step(u.x,.91)*step(.12,u.y)*step(u.y,.9)*step(.25,G(u+.2,vec2(44.,22.)));o.c=vec3(.84,.79,.67)*(.82+.2*f)*(1.-.72*l*.8);o.c*=1.-.3*smoothstep(.55,.75,f);o.r=.95;o.h=.5+.25*f;}
else if(K==14){vec2 q=abs(fract(u*4.)-.5);float d=q.x+q.y;vec3 c=mix(vec3(.36,.05,.05),vec3(.08,.07,.12),step(.3,d));c=mix(c,vec3(.62,.48,.28),step(.24,d)*step(d,.3)+step(d,.08));float w=N(u*256.,256.);o.c=c*(.6+.5*w)*(.6+.6*f);o.r=1.;o.h=.5+.3*w+.1*f;}
else{o.c=vec3(f,F(u+.3,3.),n);o.h=g;}
return o;}
void main(){M m=mat(v);float e=1./512.;float x=mat(fract(v+vec2(e,0))).h,y=mat(fract(v+vec2(0,e))).h;
a=vec4(clamp(m.c,0.,1.),clamp(m.r,.05,1.));b=vec4(clamp((m.h-x)*3.5,-.5,.5)+.5,clamp((m.h-y)*3.5,-.5,.5)+.5,m.h,m.m);}`
const SCENE_VS = GLSL_HEAD + `
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 u;layout(location=3)in vec4 k;layout(location=4)in vec3 t;
uniform mat4 VP,M;uniform float T;out vec3 P,Q;out vec2 U;flat out vec4 X;out vec3 C;
void main(){vec3 q=p;float s=k.w<0.?-k.w:0.;q.x+=sin(T*1.1+p.y*2.5)*.012*s;q.z+=sin(T*.83+p.y*3.1+p.x*2.)*.012*s;vec4 w=M*vec4(q,1);P=w.xyz;Q=mat3(M)*n;U=u;X=k;C=t;gl_Position=VP*w;}`
const FLESH_VS = GLSL_HEAD + `
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 u;layout(location=3)in vec4 k;layout(location=4)in vec3 t;layout(location=5)in uvec4 b;layout(location=6)in vec4 w;layout(location=7)in vec3 m;
uniform mat4 VP,M;uniform vec4 B[183];uniform float T,MORPH;out vec3 P,Q;out vec2 U;flat out vec4 X;out vec3 C;out vec4 G;
void main(){vec4 q=vec4(p*2.+m*.125*MORPH,1);q.x+=sin(T*1.7+p.y*7.)*.012*k.z;q.z+=sin(T*1.3+p.y*9.+p.x*8.)*.014*k.z;
vec4 a=vec4(0),c=a,d=a;for(int i=0;i<4;i++){int j=int(b[i])*3;a+=B[j]*w[i];c+=B[j+1]*w[i];d+=B[j+2]*w[i];}
vec4 z=M*vec4(dot(a,q),dot(c,q),dot(d,q),1);P=z.xyz;Q=mat3(M)*vec3(dot(a.xyz,n),dot(c.xyz,n),dot(d.xyz,n));U=u*8.;X=vec4(floor(k.x*255.+.5),0,0,0);G=vec4(p.y*2.,k.y,0,k.w);C=t;gl_Position=X.x>2.5&&MORPH<.2?vec4(2,2,2,1):VP*z;}`
const DEPTH_FS = GLSL_HEAD + "void main(){}"
const LIGHT_LIB = `
uniform vec3 FP,FD,FC;uniform mat4 FM;uniform sampler2DShadow FS;
uniform vec4 LP[6],LC[6];uniform vec4 LD[6];uniform mat4 LM[6];uniform sampler2DArrayShadow LS;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float cookie(vec2 q){float r=length(q);return (smoothstep(.96,.62,r)*.35+smoothstep(.62,.0,r)*.75+smoothstep(.07,.0,abs(r-.60))*.10)*(.9+.1*sin(q.x*9.+2.)*sin(q.y*7.));}
float flash1(vec3 w,out vec2 q){vec4 s=FM*vec4(w,1);q=s.xy/s.w;if(s.w<=0.)return 0.;vec3 c=s.xyz/s.w*.5+.5;return texture(FS,vec3(c.xy,c.z-.0006));}`
const SCENE_FS = `
in vec3 P,Q;in vec2 U;flat in vec4 X;in vec3 C;layout(location=0)out vec4 o;
#ifdef FLESH
in vec4 G;uniform sampler2D SK;uniform float SHINE,WETF,PALE;
#endif
uniform sampler2DArray TA,TB;uniform sampler2D RF;uniform vec3 EYE,AMB,FOG,BP,BC;uniform vec2 RES;uniform float DENS,MIR,GRIME,WETALL,T;uniform float LI[16];
${LIGHT_LIB}
const vec2 D[8]=vec2[8](vec2(-.61,.35),vec2(.22,.86),vec2(.75,.17),vec2(-.15,-.25),vec2(.41,-.72),vec2(-.76,-.47),vec2(-.38,.02),vec2(.1,.37));
float ggx(vec3 N,vec3 V,vec3 L,float r,out float nl){nl=max(dot(N,L),0.);vec3 h=normalize(V+L);float a=r*r,a2=a*a,nh=max(dot(N,h),0.),nv=max(dot(N,V),1e-3),d=nh*nh*(a2-1.)+1.;float g=a*.5+1e-3;return a2/(3.1416*d*d)*.25/((nl*(1.-g)+g)*(nv*(1.-g)+g));}
void main(){
if(MIR>.5&&P.y<.004)discard;
float l=X.x,ao=1.;vec3 sk=vec3(0);vec3 V=normalize(EYE-P);vec3 N0=normalize(Q);if(dot(N0,V)<0.)N0=-N0;
#ifdef FLESH
vec4 a,b;vec4 s0=texture(SK,U),pr=texture(TB,vec3(U*26.,10.));vec2 ex=vec2(1./2048.,0);vec3 lw=vec3(.4,.4,.2);float hx=dot(texture(SK,U+ex.xy).rgb-texture(SK,U-ex.xy).rgb,lw),hy=dot(texture(SK,U+ex.yx).rgb-texture(SK,U-ex.yx).rgb,lw);
ao=G.w;
if(l<.5){a=texture(TA,vec3(U,7.));b=texture(TB,vec3(U,7.));a.rgb*=.85+.3*texture(TA,vec3(U*.21,15.)).r;}
else if(l<1.5){a=vec4(s0.rgb,G.y>.5?mix(.22,.05,step(.9,G.y)):mix(.62,.34,clamp(pr.z*.6+WETF,0.,1.)));b=G.y>.5?vec4(.5,.5,.5,0):vec4(clamp(vec2(.5)-vec2(hx,hy)*1.5+(pr.xy-.5)*.35,0.,1.),.5,0);if(G.y<.5){float g0=dot(s0.rgb,vec3(.3,.6,.1));a.rgb=mix(a.rgb,vec3(g0)*vec3(.94,.93,.84),PALE);sk=a.rgb*a.rgb*mix(vec3(.45,.15,.08),vec3(.16,.10,.09),PALE);}}
else if(l<2.5){vec2 q=U*14.,h=abs(fract(vec2(q.x+q.y,q.x-q.y)*.5)-.5);float ln=max(smoothstep(.40,.46,h.x),smoothstep(.40,.46,h.y)),dt=smoothstep(.16,.10,length(h));a=texture(TA,vec3(U*1.6,7.));b=texture(TB,vec3(U*1.6,7.));a.rgb*=mix(vec3(.84,.80,.72),vec3(.50,.07,.06),max(ln,dt));}
else{a=vec4(1,1,1,.42);b=vec4(.5,.5,.5,0);}
#else
vec4 a=texture(TA,vec3(U,l)),b=texture(TB,vec3(U,l));
#endif
vec3 e1=dFdx(P),e2=dFdy(P);vec2 d1=dFdx(U),d2=dFdy(U);vec3 c1=cross(e2,N0),c2=cross(N0,e1);vec3 Tn=c1*d1.x+c2*d2.x,Bn=c1*d1.y+c2*d2.y;float iv=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-12));
vec2 nm=(b.xy*2.-1.)*1.5;vec3 N=normalize(N0+(Tn*nm.x+Bn*nm.y)*iv);
vec3 al=a.rgb*a.rgb*C;float ro=a.a,me=b.a,wet=max(X.z,0.);
vec2 gu=abs(N0.y)>.6?P.xz:abs(N0.x)>.6?P.zy:P.xy;vec3 g1=texture(TA,vec3(gu*.13,15.)).rgb,g2=texture(TA,vec3(gu*.61+.3,15.)).rgb;
#ifndef FLESH
float up=abs(N0.y)>.6?0.:1.,dirt=up*(smoothstep(.75,.0,P.y+g2.x*.5-.25)*.75+smoothstep(.56,.75,g1.y)*.5*smoothstep(.0,2.8,P.y+g2.y))+(1.-up)*smoothstep(.45,.72,g1.x)*.55;
dirt*=GRIME*step(X.y,.001);
if(l<.5){vec3 g3=texture(TA,vec3(gu*.047+.4,15.)).rgb;float q=g3.g+(g2.r-.5)*.22+(g1.r-.5)*.15,pe=smoothstep(.555,.572,q),rim=smoothstep(.53,.555,q)*(1.-pe);al=mix(al*(1.+.25*rim),vec3(.20,.17,.14)*(.6+g2.g*.8),pe);ro=mix(ro,.95,pe);vec2 gr=vec2(dFdx(q),dFdy(q));N=normalize(N-(e1*gr.x+e2*gr.y)/max(dot(e1,e1),1e-7)*.004*rim);float ck=abs(g3.r-.5+(g2.g-.5)*.05+(g1.g-.5)*.06);al*=1.-.7*smoothstep(.0035,.0,ck)*step(.47,g3.g+.06);}
al*=mix(vec3(1),vec3(.30,.24,.17),clamp(dirt*(.5+g2.x),0.,.92));ro=mix(ro,.95,dirt*.6);
float pud=wet*smoothstep(.50,.60,g1.x*.6+g2.y*.35+wet*.12);ro=mix(ro,.045,pud);ro=mix(ro,ro*.55,wet*.5);al*=1.-.45*pud;N=normalize(mix(N,N0+vec3(sin(P.z*30.+T)*.004,0,cos(P.x*27.+T)*.004),pud));
#endif
ro=clamp(ro,.04,1.);vec3 F0=mix(vec3(.04),al,me),df=al*(1.-me)/3.1416,s=vec3(0);
float j=ign(gl_FragCoord.xy)*6.2832;mat2 R=mat2(cos(j),sin(j),-sin(j),cos(j));float nl;
vec3 Pf=P+N0*.012;
{vec3 L=FP-P;float d=length(L);L/=d;
#ifdef FLESH
{vec4 q=FM*vec4(P,1);if(q.w>0.){float c0=dot(N0,L),wr=clamp((c0+.4)/1.4,0.,1.);s+=sk*FC*cookie(q.xy/q.w)*(wr*wr-max(c0,0.)*.6)*.11/(d*d*.55+.6);s+=FC*SHINE*step(.95,G.y)*smoothstep(.075,.02,dot(a.rgb,lw))*vec3(1.,.82,.62)*pow(max(dot(L,V),0.),40.)/(d*d*.2+1.);}}
#endif
if(FC.x+FC.y>0.&&dot(N0,L)>0.){vec4 q=FM*vec4(Pf+N0*d*.004,1);if(q.w>0.){vec2 z=q.xy/q.w;float k=cookie(z);if(k>.001){vec3 c=q.xyz/q.w*.5+.5;float sh=0.;for(int i=0;i<8;i++)sh+=texture(FS,vec3(c.xy+R*D[i]*.0021,c.z-.00035));float sp=ggx(N,V,L,ro,nl);vec3 fr=F0+(1.-F0)*pow(1.-max(dot(normalize(V+L),V),0.),5.);s+=(df+sp*fr)*nl*FC*k*sh*.125/(d*d*.55+.6);}}}}
for(int i=0;i<6;i++){if(LC[i].a<-.5)continue;vec3 L=LP[i].xyz-P;float d=length(L);if(d>LP[i].w)continue;L/=d;float f=1.-pow(d/LP[i].w,4.);f*=f;float co=dot(-L,LD[i].xyz);vec3 cc=LC[i].rgb;
s+=df*cc*f*.03/(d+.6);
float k=smoothstep(LD[i].w,LD[i].w+.35*(1.-LD[i].w)+.02,co)*f/(d*d+.12);if(k<=.0002||dot(N0,L)<=0.)continue;
vec4 q=LM[i]*vec4(Pf+N0*d*.006,1);vec3 c=q.xyz/q.w*.5+.5;float sh=0.;for(int n=0;n<5;n++)sh+=textureGrad(LS,vec4(c.xy+R*D[n]*.0055,LC[i].a,c.z-.0009),vec2(0),vec2(0));
float sp=ggx(N,V,L,max(ro,.09),nl);vec3 fr=F0+(1.-F0)*pow(1.-max(dot(normalize(V+L),V),0.),5.);s+=(df+min(sp,60.)*fr)*nl*cc*k*sh*.2;}
{vec3 L=BP-P;float d=length(L);s+=df*BC*max(dot(N,L/d)*.7+.3,0.)/(d*d+1.2);}
s+=al*AMB*(.55+.45*N.y);
#ifdef FLESH
s*=mix(.22,1.,ao);
#endif
#ifndef FLESH
if(MIR<.5&&wet>0.){vec2 z=gl_FragCoord.xy/RES+N.xz*vec2(.06,.10)*(1.-pud*.6);float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);s+=textureLod(RF,z,clamp(ro*6.5,0.,5.)).rgb*fr*mix(.55,1.,pud)*(1.-ro*.7);}
if(X.y>0.){float q=X.w>0.5?LI[int(X.w+.5)-1]:1.;s+=C*X.y*q*(l>15.5?a.rgb:vec3(.75+.25*a.r));}
#endif
float D0=length(EYE-P);float fg=1.-exp(-D0*DENS);s=mix(s,FOG,fg);
o=vec4(s,1);}`
const DUST_VS = GLSL_HEAD + `
uniform mat4 VP;uniform vec3 EYE,WIND;uniform float T,PX,BOX;out float A;out vec3 C;uniform vec3 AMB;
${LIGHT_LIB}
float h(float n){return fract(sin(n*91.345)*47453.5);}
void main(){float i=float(gl_VertexID);vec3 r=vec3(h(i),h(i+.31),h(i+.77))*BOX;vec3 w=r+WIND*T*(.6+.8*h(i+.5))+vec3(sin(T*.3+i),sin(T*.21+i*1.7)*.6,cos(T*.27+i*.6))*.12;vec3 q=mod(w-EYE,BOX)-BOX*.5+EYE;
vec4 c=VP*vec4(q,1);gl_Position=c;float d=c.w;gl_PointSize=clamp(PX*(.0022+.004*h(i+.9))/max(d,.2),1.,9.);
vec2 z;float s=flash1(q,z);float fd=length(q-FP);C=FC*s*cookie(z)*.05/(fd*fd*.5+.5)+AMB*.4;
for(int k=0;k<3;k++){if(LC[k].a<-.5)continue;vec3 L=LP[k].xyz-q;float l=length(L);float co=dot(-L/l,LD[k].xyz);C+=LC[k].rgb*smoothstep(LD[k].w,1.,co)*.012/(l*l+.2)*step(l,LP[k].w);}
A=smoothstep(BOX*.5,BOX*.3,d)*smoothstep(.15,.6,d);}`
const DUST_FS = GLSL_HEAD + "in float A;in vec3 C;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;o=vec4(C*A*smoothstep(1.,.1,dot(q,q)),0);}"
const FOG_FS = GLSL_HEAD + `
in vec2 v;out vec4 o;uniform sampler2D Z;uniform mat4 IV;uniform vec3 EYE,AMB;uniform vec2 RES;uniform float FR,MIST,T;uniform vec3 WIND;uniform sampler2DArray TA;
${LIGHT_LIB}
vec3 W(vec2 u,float z){vec4 p=IV*vec4(u*2.-1.,z*2.-1.,1);return p.xyz/p.w;}
vec2 mid(vec2 u){return (floor(u*RES)+.5)/RES;}
void main(){vec2 v0=mid(v);float z=texture(Z,v0).r;vec3 p=W(v0,z),d=p-EYE;float L=length(d);d/=L;float far=min(L,18.),j=fract(ign(gl_FragCoord.xy)+FR*.618);vec3 s=vec3(0);
float st=far/14.;
for(int i=0;i<14;i++){vec3 q=EYE+d*(float(i)+j)*st;vec3 c=vec3(0);vec2 k;float f=flash1(q,k);if(f>0.){float e=length(q-FP);float ph=.35+1.6*pow(max(dot(d,FD),0.),6.);c+=FC*f*cookie(k)*ph/(e*e*.9+1.6)*.011;}
for(int n=0;n<3;n++){if(LC[n].a<-.5)continue;vec3 l=LP[n].xyz-q;float e=length(l);l/=e;float co=dot(-l,LD[n].xyz);float a=smoothstep(LD[n].w,LD[n].w+.35*(1.-LD[n].w)+.02,co);if(a<=0.||e>LP[n].w)continue;vec4 m=LM[n]*vec4(q,1);vec3 u=m.xyz/m.w*.5+.5;float h=textureGrad(LS,vec4(u.xy,LC[n].a,u.z-.001),vec2(0),vec2(0));c+=LC[n].rgb*a*h/(e*e+.5)*.017;}
float den=MIST*(.55+.9*texture(TA,vec3(q.xz*.09+WIND.xz*T*.05+q.y*.11,15.)).g);s+=(c+AMB*.12)*den*st;}
float oc=0.;vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(dot(n,d)>0.)n=-n;if(L<14.){float a0=j*6.2832;for(int i=0;i<8;i++){float a=a0+float(i)*2.4,r=(float(i)+.6)/8.;vec2 u=mid(v+vec2(cos(a),sin(a)*RES.x/RES.y)*r*.16/max(L,.7));vec3 q=W(u,texture(Z,u).r)-p;float e=length(q);oc+=max(dot(n,q/(e+1e-4))-.12,0.)*smoothstep(.6,.1,e);}}
o=vec4(s,1.-clamp(oc*.2,0.,.75));}`
const DOWN_FS = GLSL_HEAD + "in vec2 v;out vec4 o;uniform sampler2D A;uniform vec2 S;uniform float CUT;void main(){vec3 c=vec3(0);float w=0.;for(int i=-4;i<=4;i++){float k=exp(-float(i*i)*.12);c+=min(texture(A,v+S*float(i)).rgb,vec3(30))*k;w+=k;}c/=w;o=vec4(CUT>0.?c*smoothstep(CUT,CUT*4.,max(c.r,max(c.g,c.b))):c,1);}"
const LOOK_FS = GLSL_HEAD + `
in vec2 v;out vec4 o;uniform sampler2D A,B,G;uniform vec2 RES,HR;uniform float T,FEAR,DARK,EXPO,RED,GRAIN;uniform vec3 TINT;
float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec4 fog(vec2 u){vec2 e=1./HR;return .25*(texture(G,u+e*vec2(-.75,-.75))+texture(G,u+e*vec2(.75,-.75))+texture(G,u+e*vec2(-.75,.75))+texture(G,u+e*vec2(.75,.75)));}
void main(){vec2 c=v-.5;float r=dot(c,c);vec2 u=v+c*r*.06+vec2(sin(v.y*14.+T*3.1),cos(v.x*11.+T*2.3))*.0035*FEAR;vec2 ca=c*r*(.012+.05*FEAR);
vec3 x=vec3(texture(A,u-ca).r,texture(A,u).g,texture(A,u+ca).b);vec4 f=fog(u);x=x*f.a+f.rgb+texture(B,u).rgb*.55;
x*=EXPO*(1.-r*(1.25+.9*FEAR));x=tone(x*TINT);x=mix(x,x*x*(3.-2.*x),.35);float l=dot(x,vec3(.3,.59,.11));x=mix(x,vec3(l),.16+.4*FEAR);x=mix(x*vec3(.93,1.,1.05),x*vec3(1.05,1.,.92),smoothstep(.05,.6,l));
x=mix(x,vec3(l*.9,l*.05,l*.03),RED);x=pow(x,vec3(1./2.2));x+=(h(v*RES*.5+fract(T)*61.)-.5)*(.036+.05*FEAR)*GRAIN*(1.2-l);
o=vec4(x*(1.-DARK),1);}`

const M4 = {
  id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  mul(a, b) {
    const o = new Float32Array(16)
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]
    return o
  },
  persp(fov, asp, n, f) {
    const t = 1 / Math.tan(fov / 2), o = new Float32Array(16)
    o[0] = t / asp
    o[5] = t
    o[10] = (f + n) / (n - f)
    o[11] = -1
    o[14] = 2 * f * n / (n - f)
    return o
  },
  look(e, d, roll = 0) {
    const up = Math.abs(d[1]) > .99 ? [0, 0, 1] : [0, 1, 0], z = V3.norm([-d[0], -d[1], -d[2]])
    let x = V3.norm(V3.cross(up, z)), y = V3.cross(z, x)
    if (roll) {
      const c = Math.cos(roll), s = Math.sin(roll)
      ;[x, y] = [x.map((v, i) => v * c + y[i] * s), y.map((v, i) => v * c - x[i] * s)]
    }
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V3.dot(x, e), -V3.dot(y, e), -V3.dot(z, e), 1])
  },
  put(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) {
    const a = Math.cos(ry), b = Math.sin(ry), c = Math.cos(rx), d = Math.sin(rx), e = Math.cos(rz), f = Math.sin(rz)
    return new Float32Array([(a * e + b * d * f) * s, c * f * s, (-b * e + a * d * f) * s, 0, (-a * f + b * d * e) * s, c * e * s, (b * f + a * d * e) * s, 0, b * c * s, -d * s, a * c * s, 0, x, y, z, 1])
  },
  inv(m) {
    const a = [...m], o = [...M4.id()]
    for (let i = 0; i < 4; i++) {
      let p = i
      for (let j = i + 1; j < 4; j++) if (Math.abs(a[j * 4 + i]) > Math.abs(a[p * 4 + i])) p = j
      for (let k = 0; k < 4; k++) {
        ;[a[i * 4 + k], a[p * 4 + k]] = [a[p * 4 + k], a[i * 4 + k]]
        ;[o[i * 4 + k], o[p * 4 + k]] = [o[p * 4 + k], o[i * 4 + k]]
      }
      const d = a[i * 4 + i]
      for (let k = 0; k < 4; k++) {
        a[i * 4 + k] /= d
        o[i * 4 + k] /= d
      }
      for (let j = 0; j < 4; j++) if (j !== i) {
        const f = a[j * 4 + i]
        for (let k = 0; k < 4; k++) {
          a[j * 4 + k] -= f * a[i * 4 + k]
          o[j * 4 + k] -= f * o[i * 4 + k]
        }
      }
    }
    return new Float32Array(o)
  }
}
const V3 = {
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm(a) {
    const l = Math.hypot(...a) || 1
    return [a[0] / l, a[1] / l, a[2] / l]
  }
}

function mesher() {
  const data = [], stack = [M4.id()], TILE = 1.25
  let m = stack[0]
  const me = {
    data,
    at(x, y, z, ry, fn, rx = 0, rz = 0) {
      stack.push(m = M4.mul(m, M4.put(x, y, z, ry, rx, rz)))
      fn()
      stack.pop()
      m = stack[stack.length - 1]
    },
    v(p, n, u, o) {
      const t = o.tint || [1, 1, 1]
      data.push(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14], m[0] * n[0] + m[4] * n[1] + m[8] * n[2], m[1] * n[0] + m[5] * n[1] + m[9] * n[2], m[2] * n[0] + m[6] * n[1] + m[10] * n[2], u[0], u[1], o.sheet >= 0 ? 16 + o.sheet : MAT[o.mat] ?? 11, o.glow || 0, o.wet || 0, o.lamp ? o.lamp : o.sway ? -o.sway : 0, t[0], t[1], t[2])
    },
    quad(a, b, c, d, o, n = V3.norm(V3.cross(b.map((v, i) => v - a[i]), d.map((v, i) => v - a[i])))) {
      const k = [0, 1, 2].sort((i, j) => Math.abs(n[j]) - Math.abs(n[i]))[0], f = p => o.fit ? null : (o.uv || [0, 0]).map((q, i) => (k === 0 ? [p[2], p[1]] : k === 1 ? [p[0], p[2]] : [p[0], p[1]])[i] / (o.tile || TILE) + q), [u0, v0, u1, v1] = o.fit || [], w = [a, b, c, d].map((p, i) => f(p) || [[u0, v1], [u1, v1], [u1, v0], [u0, v0]][i])
      for (const i of [0, 1, 2, 0, 2, 3]) me.v([a, b, c, d][i], n, w[i], o)
    },
    box(x, y, z, w, hh, d, o = {}) {
      const s = [w / 2, hh / 2, d / 2], e = Math.min(o.bev ?? .012, ...s.map(v => v * .45)), c = [x, y + hh / 2, z], uv = o.uv || [x * .37 + z * .11, z * .29 + y * .17], q = {...o, uv}
      const pt = (sx, sy, sz, k) => [c[0] + sx * (s[0] - (k === 0 ? 0 : e)), c[1] + sy * (s[1] - (k === 1 ? 0 : e)), c[2] + sz * (s[2] - (k === 2 ? 0 : e))]
      for (let k = 0; k < 3; k++) for (const g of [-1, 1]) {
        const [i, j] = [(k + 1) % 3, (k + 2) % 3], S = (u, v) => {
          const r = []
          r[k] = g
          r[i] = u * g
          r[j] = v
          return pt(...r, k)
        }, n = [0, 0, 0]
        n[k] = g
        me.quad(S(-1, -1), S(1, -1), S(1, 1), S(-1, 1), q, n)
      }
      if (e < .002) return
      for (let k = 0; k < 3; k++) for (const a of [-1, 1]) for (const b of [-1, 1]) {
        const i = (k + 1) % 3, j = (k + 2) % 3, S = (t, f) => {
          const r = []
          r[k] = t
          r[i] = a
          r[j] = b
          return pt(...r, f)
        }, n = [0, 0, 0]
        n[i] = a * .707
        n[j] = b * .707
        me.quad(S(-1, i), S(1, i), S(1, j), S(-1, j), q, n)
      }
    },
    lathe(prof, o = {}, seg = 18) {
      for (let i = 0; i < prof.length - 1; i++) {
        const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / l, nr = (y1 - y0) / l
        for (let j = 0; j < seg; j++) {
          const p = (r, y, t) => [Math.cos(t) * r, y, Math.sin(t) * r], n = t => [Math.cos(t) * nr, ny, Math.sin(t) * nr], a = j / seg * TAU, b = (j + 1) / seg * TAU, R = Math.max(r0, r1, .05), U = (t, y, r) => [t * R / TILE, (y + (nr < .3 ? r : 0)) / TILE]
          const vs = [[p(r0, y0, a), n(a), U(a, y0, r0)], [p(r0, y0, b), n(b), U(b, y0, r0)], [p(r1, y1, b), n(b), U(b, y1, r1)], [p(r1, y1, a), n(a), U(a, y1, r1)]]
          for (const q of [0, 1, 2, 0, 2, 3]) me.v(...vs[q], o)
        }
      }
    },
    cyl(x, y, z, r, hh, o = {}, seg = 14) {
      const e = Math.min(.006, r * .3)
      me.at(x, y, z, 0, () => me.lathe([[0, 0], [r - e, 0], [r, e], [r, hh - e], [r - e, hh], [0, hh]], o, seg))
    },
    rod(a, b, r, o = {}, seg = 8) {
      const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d)
      me.at(...a, Math.atan2(d[0], d[2]), () => me.lathe([[0, 0], [r, 0], [r, l], [0, l]], o, seg), Math.acos(clamp(d[1] / l, -1, 1)))
    },
    pipe(pts, r, o) {
      for (let i = 0; i < pts.length - 1; i++) me.rod(pts[i], pts[i + 1], r, o)
    },
    blob(f, lo, hi, step, paint) {
      const [nx, ny, nz] = lo.map((v, i) => Math.ceil((hi[i] - v) / step) + 1), g = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), vs = [], at = (i, j, k) => i + nx * (j + ny * k)
      for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g[at(i, j, k)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step)
      for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        let n = 0, s = [0, 0, 0], mask = 0
        const c = []
        for (let q = 0; q < 8; q++) {
          c[q] = g[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]
          if (c[q] < 0) mask |= 1 << q
        }
        if (!mask || mask === 255) continue
        for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) {
          if (q & b) continue
          const w = q | b
          if (c[q] < 0 === c[w] < 0) continue
          const t = c[q] / (c[q] - c[w])
          s[0] += (q & 1) + (b === 1 ? t : 0)
          s[1] += (q >> 1 & 1) + (b === 2 ? t : 0)
          s[2] += (q >> 2) + (b === 4 ? t : 0)
          n++
        }
        id[at(i, j, k)] = vs.length
        vs.push([lo[0] + (i + s[0] / n) * step, lo[1] + (j + s[1] / n) * step, lo[2] + (k + s[2] / n) * step])
      }
      const e = step * .6, info = vs.map(p => {
        const n = V3.norm([f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)])
        return [n, paint(p, n)]
      }), put = i => {
        const p = vs[i], [n, o] = info[i]
        me.v(p, n, [(p[0] * .8 + p[2] * .6) * 1.1, p[1] * 1.1 + p[2] * .2], o)
      }
      for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
        const a = g[at(i, j, k)] < 0
        for (const [b, q] of [[g[at(i + 1, j, k)] < 0, [at(i, j, k), at(i, j - 1, k), at(i, j - 1, k - 1), at(i, j, k - 1)]], [g[at(i, j + 1, k)] < 0, [at(i, j, k), at(i, j, k - 1), at(i - 1, j, k - 1), at(i - 1, j, k)]], [g[at(i, j, k + 1)] < 0, [at(i, j, k), at(i - 1, j, k), at(i - 1, j - 1, k), at(i, j - 1, k)]]]) {
          if (a === b) continue
          const r = q.map(x => id[x])
          if (r.some(x => x < 0)) continue
          for (const x of [0, 1, 2, 0, 2, 3]) put(r[x])
        }
      }
    }
  }
  return me
}

let dread
function engine() {
  if (dread) return dread
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl2", {antialias: false, alpha: false, depth: false, powerPreference: "high-performance"})
  if (!gl) return null
  const hdr = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float")
  gl.getExtension("OES_texture_float_linear")
  canvas.addEventListener("webglcontextlost", e => {
    e.preventDefault()
    dread = null
  })
  const prog = (vs, fs) => {
    const p = gl.createProgram(), add = (t, s) => {
      const x = gl.createShader(t)
      gl.shaderSource(x, s)
      gl.compileShader(x)
      gl.attachShader(p, x)
      return x
    }, a = add(gl.VERTEX_SHADER, vs), b = add(gl.FRAGMENT_SHADER, fs)
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(a) + gl.getShaderInfoLog(b) + gl.getProgramInfoLog(p))
    const u = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name
      u[n.replace("[0]", "")] = gl.getUniformLocation(p, n)
    }
    return {p, u}
  }
  const tex = (kind, fmt, w, hh, o = {}) => {
    const t = gl.createTexture(), [inner, f, ty] = {hdr: hdr ? [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], rgba: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], depth: [gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT]}[fmt]
    gl.bindTexture(kind, t)
    const n = o.mips ? Math.floor(Math.log2(Math.max(w, hh))) + 1 : 1
    o.layers ? gl.texStorage3D(kind, n, inner, w, hh, o.layers) : gl.texStorage2D(kind, n, inner, w, hh)
    const near = fmt === "depth" && !o.cmp
    gl.texParameteri(kind, gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : o.mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    gl.texParameteri(kind, gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR)
    const wrap = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE
    gl.texParameteri(kind, gl.TEXTURE_WRAP_S, wrap)
    gl.texParameteri(kind, gl.TEXTURE_WRAP_T, wrap)
    if (o.cmp) {
      gl.texParameteri(kind, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE)
      gl.texParameteri(kind, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL)
    }
    return t
  }
  const T2 = gl.TEXTURE_2D, TA = gl.TEXTURE_2D_ARRAY, FB = gl.FRAMEBUFFER, empty = gl.createVertexArray()
  const target = (w, hh, o = {}) => {
    const f = gl.createFramebuffer(), c = tex(T2, "hdr", w, hh, o)
    gl.bindFramebuffer(FB, f)
    gl.framebufferTexture2D(FB, gl.COLOR_ATTACHMENT0, T2, c, 0)
    let z
    if (o.depth) {
      z = tex(T2, "depth", w, hh)
      gl.framebufferTexture2D(FB, gl.DEPTH_ATTACHMENT, T2, z, 0)
    }
    return {f, c, z, w, h: hh}
  }
  const bake = prog(FULL_VS, BAKE_FS), SZ = 512, alb = tex(TA, "rgba", SZ, SZ, {layers: 20, mips: true, repeat: true}), nrm = tex(TA, "rgba", SZ, SZ, {layers: 20, mips: true, repeat: true}), bf = gl.createFramebuffer()
  gl.bindVertexArray(empty)
  gl.useProgram(bake.p)
  gl.bindFramebuffer(FB, bf)
  gl.viewport(0, 0, SZ, SZ)
  for (let i = 0; i < 16; i++) {
    gl.framebufferTextureLayer(FB, gl.COLOR_ATTACHMENT0, alb, 0, i)
    gl.framebufferTextureLayer(FB, gl.COLOR_ATTACHMENT1, nrm, 0, i)
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1])
    gl.uniform1i(bake.u.K, i)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const an = gl.getExtension("EXT_texture_filter_anisotropic")
  for (const t of [alb, nrm]) {
    gl.bindTexture(TA, t)
    gl.generateMipmap(TA)
    if (an) gl.texParameterf(TA, an.TEXTURE_MAX_ANISOTROPY_EXT, 8)
  }
  gl.deleteFramebuffer(bf)
  gl.deleteProgram(bake.p)
  const scene = prog(SCENE_VS, GLSL_HEAD + SCENE_FS), fscene = prog(FLESH_VS, GLSL_HEAD + "#define FLESH\n" + SCENE_FS), fdepth = prog(FLESH_VS, DEPTH_FS), depth = prog(SCENE_VS, DEPTH_FS), dust = prog(DUST_VS, DUST_FS), fogp = prog(FULL_VS, FOG_FS), down = prog(FULL_VS, DOWN_FS), look = prog(FULL_VS, LOOK_FS)
  const FS = 1024, LS = 512, fsh = tex(T2, "depth", FS, FS, {cmp: 1}), lsh = tex(TA, "depth", LS, LS, {cmp: 1, layers: 16}), sf = gl.createFramebuffer()
  gl.bindFramebuffer(FB, sf)
  gl.drawBuffers([gl.NONE])
  let R = null
  const resize = (w, hh) => {
    if (R?.w === w && R.h === hh) return
    if (R) {
      for (const t of [R.main, R.mir, R.fog, R.b1, R.b2]) {
        gl.deleteFramebuffer(t.f)
        gl.deleteTexture(t.c)
        if (t.z) gl.deleteTexture(t.z)
      }
      if (R.ms) {
        gl.deleteFramebuffer(R.ms.f)
        gl.deleteRenderbuffer(R.ms.c)
        gl.deleteRenderbuffer(R.ms.z)
      }
    }
    canvas.width = w
    canvas.height = hh
    const a = w >> 1, b = hh >> 1
    R = {w, h: hh, main: target(w, hh, {depth: true}), mir: target(a, b, {depth: true, mips: true}), fog: target(a, b), b1: target(w >> 2, hh >> 2), b2: target(w >> 2, hh >> 2)}
    if (hdr && gl.getExtension("EXT_color_buffer_float")) {
      const f = gl.createFramebuffer(), c = gl.createRenderbuffer(), z = gl.createRenderbuffer()
      gl.bindFramebuffer(FB, f)
      gl.bindRenderbuffer(gl.RENDERBUFFER, c)
      const n = Math.min(4, (gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [0])[0])
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA16F, w, hh)
      gl.framebufferRenderbuffer(FB, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c)
      gl.bindRenderbuffer(gl.RENDERBUFFER, z)
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, hh)
      gl.framebufferRenderbuffer(FB, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z)
      R.ms = {f, c, z}
      if (n < 2 || gl.checkFramebufferStatus(FB) !== gl.FRAMEBUFFER_COMPLETE) R.ms = null
    }
  }
  const bind = (unit, kind, t) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(kind, t)
  }
  const lightUp = (u, w) => {
    gl.uniform3fv(u.FP, w.flash.p)
    gl.uniform3fv(u.FD, w.flash.d)
    gl.uniform3fv(u.FC, w.flash.c)
    gl.uniformMatrix4fv(u.FM, false, w.flash.m)
    gl.uniform4fv(u.LP, w.up.LP)
    gl.uniform4fv(u.LC, w.up.LC)
    gl.uniform4fv(u.LD, w.up.LD)
    gl.uniformMatrix4fv(u.LM, false, w.up.LM)
    bind(0, TA, alb)
    bind(1, TA, nrm)
    bind(2, T2, fsh)
    bind(3, TA, lsh)
    gl.uniform1i(u.TA, 0)
    gl.uniform1i(u.TB, 1)
    gl.uniform1i(u.FS, 2)
    gl.uniform1i(u.LS, 3)
  }
  const ID = M4.id()
  const geometry = (w, q, shadow, vp, also) => {
    gl.useProgram(q.p)
    gl.uniformMatrix4fv(q.u.VP, false, vp)
    also?.(q.u)
    for (const o of w.parts) {
      if (o.on === false || shadow && o.ghost || !o.n || o.skin) continue
      gl.uniformMatrix4fv(q.u.M, false, o.m || ID)
      gl.bindVertexArray(o.va)
      gl.drawArrays(gl.TRIANGLES, 0, o.n)
    }
    const list = w.parts.filter(o => o.skin && o.on)
    if (!list.length) return
    const f = shadow ? fdepth : fscene
    gl.useProgram(f.p)
    gl.uniformMatrix4fv(f.u.VP, false, vp)
    gl.uniform1f(f.u.T, w.time)
    also?.(f.u)
    for (const o of list) {
      gl.uniformMatrix4fv(f.u.M, false, o.m || ID)
      gl.uniform4fv(f.u.B, o.pose)
      gl.uniform1f(f.u.MORPH, o.morph || 0)
      if (!shadow) {
        gl.uniform1f(f.u.SHINE, o.shine || 0)
        gl.uniform1f(f.u.WETF, o.wet || 0)
        gl.uniform1f(f.u.PALE, o.alive ? 0 : Math.min(.72, o.morph || 0))
        bind(7, T2, o.skin)
        gl.uniform1i(f.u.SK, 7)
      }
      gl.bindVertexArray(o.va)
      gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_SHORT, 0)
    }
  }
  const full = () => {
    gl.bindVertexArray(empty)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const spot = (p, d, half, far) => M4.mul(M4.persp(half * 2, 1, .06, far), M4.look(p, d))
  dread = {
    canvas, gl,
    part(data, o = {}) {
      const va = gl.createVertexArray(), b = gl.createBuffer()
      gl.bindVertexArray(va)
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
      ;[3, 3, 2, 4, 3].reduce((at, n, i) => {
        gl.enableVertexAttribArray(i)
        gl.vertexAttribPointer(i, n, gl.FLOAT, false, 60, at * 4)
        return at + n
      }, 0)
      gl.bindVertexArray(null)
      return Object.assign({va, b, n: data.length / 15, m: null}, o)
    },
    human(h) {
      if (h.gl === gl) return {...h.part}
      const raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), va = gl.createVertexArray(), b = gl.createBuffer(), e = gl.createBuffer(), tri = raw(h.tris)
      gl.bindVertexArray(va)
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, raw(h.mesh), gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, tri, gl.STATIC_DRAW)
      for (const [i, n, t, at] of [[0, 3, gl.SHORT, 0], [1, 3, gl.BYTE, 8], [2, 2, gl.UNSIGNED_SHORT, 12], [3, 4, gl.UNSIGNED_BYTE, 16], [4, 3, gl.UNSIGNED_BYTE, 20], [6, 4, gl.UNSIGNED_BYTE, 28], [7, 3, gl.SHORT, 32]]) {
        gl.enableVertexAttribArray(i)
        gl.vertexAttribPointer(i, n, t, true, 40, at)
      }
      gl.enableVertexAttribArray(5)
      gl.vertexAttribIPointer(5, 4, gl.UNSIGNED_BYTE, 40, 24)
      gl.bindVertexArray(null)
      const t = gl.createTexture()
      gl.bindTexture(T2, t)
      gl.texImage2D(T2, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, h.img)
      gl.generateMipmap(T2)
      gl.texParameteri(T2, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      if (an) gl.texParameterf(T2, an.TEXTURE_MAX_ANISOTROPY_EXT, 8)
      h.gl = gl
      h.part = {va, b, n: tri.length / 2, m: null, skin: t, keep: true}
      return {...h.part}
    },
    paint(i, k) {
      const x = new Uint8Array(SZ * SZ * 4)
      for (let j = 0; j < x.length; j += 4) x[j] = x[j + 1] = x[j + 2] = 128
      gl.bindTexture(TA, alb)
      gl.texSubImage3D(TA, 0, 0, 0, i, SZ, SZ, 1, gl.RGBA, gl.UNSIGNED_BYTE, k)
      gl.generateMipmap(TA)
      gl.bindTexture(TA, nrm)
      gl.texSubImage3D(TA, 0, 0, 0, i, SZ, SZ, 1, gl.RGBA, gl.UNSIGNED_BYTE, x)
      gl.generateMipmap(TA)
    },
    drop(parts) {
      for (const o of parts) if (!o.keep) {
        gl.deleteVertexArray(o.va)
        gl.deleteBuffer(o.b)
      }
    },
    draw(w, W, H, t) {
      resize(W, H)
      gl.enable(gl.DEPTH_TEST)
      gl.disable(gl.BLEND)
      gl.disable(gl.CULL_FACE)
      const cam = w.cam, view = M4.look(cam.p, cam.d, cam.roll), proj = M4.persp(cam.fov, W / H, .05, 90), VP = M4.mul(proj, view), fl = w.flash
      fl.m = spot(fl.p, fl.d, fl.half, 40)
      w.time = t
      gl.useProgram(depth.p)
      gl.uniform1f(depth.u.T, t)
      gl.enable(gl.POLYGON_OFFSET_FILL)
      gl.polygonOffset(1.6, 3)
      gl.bindFramebuffer(FB, sf)
      if (fl.c[0] > 0) {
        gl.framebufferTexture2D(FB, gl.DEPTH_ATTACHMENT, T2, fsh, 0)
        gl.viewport(0, 0, FS, FS)
        gl.clear(gl.DEPTH_BUFFER_BIT)
        geometry(w, depth, true, fl.m)
      }
      const near = w.lamps.filter(l => l.now > .004).map(l => [l.now * l.r / (.6 + Math.hypot(l.p[0] - cam.p[0], l.p[1] - cam.p[1], l.p[2] - cam.p[2])), l]).sort((a, b) => b[0] - a[0]).slice(0, 6).map(x => x[1])
      const up = w.up = {LP: new Float32Array(24), LC: new Float32Array(24), LD: new Float32Array(24), LM: new Float32Array(96)}
      for (let i = 0; i < 6; i++) {
        const l = near[i]
        if (!l) {
          up.LC[i * 4 + 3] = -1
          continue
        }
        if (!l.m || l.moved) {
          l.m = spot(l.p, l.d, Math.min(1.36, Math.acos(l.cone) + .06), l.r + 1)
          l.dirty = true
          l.moved = false
        }
        if (l.dirty) {
          l.dirty = false
          gl.framebufferTextureLayer(FB, gl.DEPTH_ATTACHMENT, lsh, 0, l.i)
          gl.viewport(0, 0, LS, LS)
          gl.clear(gl.DEPTH_BUFFER_BIT)
          geometry(w, depth, true, l.m)
        }
        up.LP.set([...l.p, l.r], i * 4)
        up.LD.set([...l.d, l.cone], i * 4)
        up.LC.set([l.c[0] * l.now, l.c[1] * l.now, l.c[2] * l.now, l.i], i * 4)
        up.LM.set(l.m, i * 16)
      }
      gl.disable(gl.POLYGON_OFFSET_FILL)
      const li = new Float32Array(16)
      w.lamps.forEach(l => li[l.i] = l.now)
      bind(4, T2, null)
      const pass = (f, a, b, vp, mir) => {
        gl.bindFramebuffer(FB, f)
        gl.viewport(0, 0, a, b)
        gl.clearColor(...w.fog, 1)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        geometry(w, scene, false, vp, u => {
          lightUp(u, w)
          gl.uniform1i(u.RF, 4)
          gl.uniform3fv(u.EYE, cam.p)
          gl.uniform3fv(u.AMB, w.amb)
          gl.uniform3fv(u.FOG, w.fog)
          gl.uniform3fv(u.BP, fl.hit)
          gl.uniform3fv(u.BC, fl.back)
          gl.uniform1f(u.DENS, w.dens)
          gl.uniform1f(u.GRIME, w.grime)
          gl.uniform1f(u.T, t)
          gl.uniform1fv(u.LI, li)
          gl.uniform1f(u.MIR, mir)
          gl.uniform2f(u.RES, a, b)
        })
      }
      if (w.mirror) {
        const flip = M4.id()
        flip[5] = -1
        pass(R.mir.f, R.mir.w, R.mir.h, M4.mul(VP, flip), 1)
        bind(4, T2, R.mir.c)
        gl.generateMipmap(T2)
      }
      const f = R.ms?.f || R.main.f
      pass(f, W, H, VP, 0)
      gl.useProgram(dust.p)
      lightUp(dust.u, w)
      gl.uniformMatrix4fv(dust.u.VP, false, VP)
      gl.uniform3fv(dust.u.EYE, cam.p)
      gl.uniform3fv(dust.u.WIND, w.wind)
      gl.uniform3fv(dust.u.AMB, w.fog)
      gl.uniform1f(dust.u.T, t)
      gl.uniform1f(dust.u.PX, H)
      gl.uniform1f(dust.u.BOX, 7)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)
      gl.depthMask(false)
      gl.bindVertexArray(empty)
      gl.drawArrays(gl.POINTS, 0, w.dust)
      gl.depthMask(true)
      gl.disable(gl.BLEND)
      if (R.ms) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.ms.f)
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, R.main.f)
        gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST)
      }
      gl.disable(gl.DEPTH_TEST)
      gl.useProgram(fogp.p)
      gl.bindFramebuffer(FB, R.fog.f)
      gl.viewport(0, 0, R.fog.w, R.fog.h)
      lightUp(fogp.u, w)
      bind(4, T2, R.main.z)
      gl.uniform1i(fogp.u.Z, 4)
      gl.uniformMatrix4fv(fogp.u.IV, false, M4.inv(VP))
      gl.uniform3fv(fogp.u.EYE, cam.p)
      gl.uniform3fv(fogp.u.AMB, w.fog)
      gl.uniform3fv(fogp.u.WIND, w.wind)
      gl.uniform2f(fogp.u.RES, W, H)
      gl.uniform1f(fogp.u.FR, Math.floor(t * 60) % 64)
      gl.uniform1f(fogp.u.MIST, w.mist)
      gl.uniform1f(fogp.u.T, t)
      full()
      gl.useProgram(down.p)
      gl.uniform1i(down.u.A, 4)
      gl.viewport(0, 0, R.b1.w, R.b1.h)
      for (const [to, from, x, y, cut] of [[R.b1, R.main, 1.6 / R.b1.w, 0, .9], [R.b2, R.b1, 0, 1.6 / R.b1.h, 0], [R.b1, R.b2, 3.4 / R.b1.w, 0, 0], [R.b2, R.b1, 0, 3.4 / R.b1.h, 0]]) {
        bind(4, T2, from.c)
        gl.bindFramebuffer(FB, to.f)
        gl.uniform2f(down.u.S, x, y)
        gl.uniform1f(down.u.CUT, cut)
        full()
      }
      gl.useProgram(look.p)
      gl.bindFramebuffer(FB, null)
      gl.viewport(0, 0, W, H)
      bind(4, T2, R.main.c)
      bind(5, T2, R.b2.c)
      bind(6, T2, R.fog.c)
      gl.uniform1i(look.u.A, 4)
      gl.uniform1i(look.u.B, 5)
      gl.uniform1i(look.u.G, 6)
      gl.uniform2f(look.u.RES, W, H)
      gl.uniform2f(look.u.HR, R.fog.w, R.fog.h)
      gl.uniform1f(look.u.T, t)
      gl.uniform1f(look.u.FEAR, w.fear)
      gl.uniform1f(look.u.DARK, w.dark)
      gl.uniform1f(look.u.RED, w.red || 0)
      gl.uniform1f(look.u.EXPO, w.expo * (.5 + conf.light * .1))
      gl.uniform1f(look.u.GRAIN, 1)
      gl.uniform3fv(look.u.TINT, w.tint)
      full()
    }
  }
  return dread
}
