/* scenes/pane.js: one window in Miami Beach during a hurricane, seen from inside. The palms bend, the water runs over the glass, a coconut hits it: it cracks and stays shut, and the candle on the sill never moves its flame.
   Then six in the morning: the same window, the same palms, the crack, a cup of coffee. The view, the palms, the candle, the coconut and the cup are real photos; the wall, the sill and the frame are built in meters around them.
   SebaPane.create({canvas, base}).start() then draw(SebaPane.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D day,crown,trunk,ground,storm,crack,wax,flame,coco,cup;
uniform vec3 p;uniform vec2 k,o,W;uniform vec4 vw,im,co;uniform float T,wind,rain,dawn,fl,hit,cr,burn,lit,mug,px,cx,mx,cs;
const float ZS=-.115,ZG=.13;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
vec4 pre(vec4 c){return vec4(li(c.rgb/max(c.a,.004))*c.a,c.a);}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
vec2 h2(vec2 q){float a=h1(q);return vec2(a,h1(q+a+7.3));}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float bx(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*smoothstep(b+s,b-s,x);}
const float AS=.9167;
/* a palm in the wind: the trunk leans, and every leaf swings round to the side the wind goes */
void palm(inout vec3 c,vec2 u,vec4 q,vec3 lim,float R,float g,float l,vec3 tint){
  float H=q.w-q.y,B=g*.15*H/.56;
  float h=clamp((q.w-u.y)/H,0.,1.15);vec2 a=vec2(u.x-B*h*h/AS,u.y);
  if(a.x>lim.x&&a.x<lim.y&&u.y>q.y&&u.y<q.w+.012&&abs(a.x-mix(q.x,q.z,clamp((u.y-q.y)/H,0.,1.)))<.03){float ty=a.y<lim.z?2.*lim.z-a.y:a.y;vec4 t=pre(textureLod(trunk,vec2(a.x,ty),l));c=c*(1.-t.a)+t.rgb*tint;}
  vec2 d=vec2((u.x-q.x)*AS-B,q.y+g*.012-u.y);float r=length(d);if(r>R*1.12)return;
  float f=atan(d.y,d.x),x=r/R,s=mix(1.,mix(1.,.40,smoothstep(.0,.75,x)),g);
  f-=g*(.10*x+.10*x*sin(T*7.-x*5.+f*2.)+.07*x*sin(T*17.+f*9.-x*9.)+.12*x*x*(no(vec2(f*5.,T*6.))-.5));f+=g*.12*x;
  f/=s;if(abs(f)>3.14159)return;r*=1.+.06*g*sin(T*11.+f*6.)*x;
  a=q.xy+vec2(cos(f)*r/AS,-sin(f)*r);if(a.x<lim.x||a.x>lim.y||a.x>.999)return;
  vec4 t=pre(textureLod(crown,a,l));c=c*(1.-t.a)+t.rgb*tint;}
vec3 night(vec2 u,float l){
  float L=fl;vec3 c;
  if(u.y<.655){vec2 s=vec2(u.x*.62-T*.045,u.y*.95+.08);float a=dot(textureLod(storm,s,l*.6+.5).rgb,vec3(.33)),b=dot(textureLod(storm,vec2(u.x*.4-T*.075+.3,u.y*.6),l*.6+1.5).rgb,vec3(.33));a=mix(a,b,.4);a=a*a;
    float low=smoothstep(.2,.66,u.y);c=a*vec3(.115,.150,.185)*(.55+.9*low)+vec3(.012,.018,.022)*low;float w=exp(-6.*length((u-vec2(.78,.12))*vec2(.7,1.)));c+=L*(a*vec3(1.5,1.75,2.3)*(.35+1.8*w)+vec3(.35,.42,.6)*w*.5);}
  else c=vec3(0);
  if(u.y>.64){float y=(u.y-.65)/.35,wv=smoothstep(.0,.05,y)*smoothstep(1.,.2,y);vec2 a=vec2(u.x+.004*wv*sin(u.y*340.-T*7.+u.x*14.),u.y+.004*wv*sin(u.x*60.+T*9.));
    vec3 g=li(textureLod(ground,vec2(a.x,(a.y-.62917)/.37083),l).rgb);float m=dot(g,vec3(.3,.5,.2));g=mix(vec3(m),g,.22)*vec3(.050,.070,.080);
    float fo=no(vec2(u.x*22.-T*2.6,y*150.+T*1.5))*no(vec2(u.x*70.-T*4.,y*260.));g+=smoothstep(.34,.7,fo)*bx(y,.02,.24,.015)*vec3(.05,.065,.07)*(1.+7.*L);g*=1.+13.*L*vec3(.85,1.,1.25);
    c=mix(c,g,smoothstep(.647,.653,u.y));}
  vec3 ti=vec3(.040,.055,.060)*(1.+13.*L*vec3(.85,1.,1.3));
  float g3=wind*(.86+.22*sin(T*1.7+1.2)+.10*sin(T*4.1)),g2=wind*(.88+.2*sin(T*1.9+.5)+.12*sin(T*3.7+1.)),g1=wind*(.86+.2*sin(T*1.8)+.13*sin(T*4.3+2.));
  palm(c,u,vec4(1.0303,.4907,1.0404,.7222),vec3(.905,1.,.535),.19,g3,l,ti);palm(c,u,vec4(.7929,.3981,.8061,.7519),vec3(.62,.945,.470),.21,g2,l,ti);palm(c,u,vec4(.3687,.25,.3687,.8148),vec3(.0,.632,.373),.285,g1,l,ti);
  /* rain in the air */
  float r=0.;for(int i=0;i<3;i++){float z=float(i),s=34.+z*22.;vec2 q=vec2(u.x*AS-u.y*-.62,u.y*.10);q=mat2(1.,0.,-.9,1.)*vec2(u.x*AS,u.y);q=vec2((u.x*AS-u.y*.95)*s,u.y*(3.4+z)-T*(9.+z*3.));vec2 e=floor(q);float n=h1(e+z*17.);q.y+=n;vec2 f=fract(q);r+=step(.55,h1(floor(q)+z*31.))*smoothstep(.12,.0,abs(f.x-.5))*smoothstep(0.,.5,f.y)*smoothstep(1.,.8,f.y)*(.5-.12*z);}
  c+=r*rain*vec3(.020,.026,.032)*(1.+16.*L)*(.4+.6*no(vec2(u.x*3.-T*3.,u.y*2.)));
  c=mix(c,vec3(.022,.030,.035)*(1.+10.*L),rain*.34*smoothstep(.25,.65,u.y)*no(vec2(u.x*2.5-T*2.2,u.y*3.)));
  return c;}
vec3 morning(vec2 u,float l){vec3 c=li(textureLod(day,u,l).rgb);float m=dot(c,vec3(.3,.55,.15));c=mix(vec3(m),c,.86);float w=exp(-pow((u.y-.65)/.24,2.)),bl=clamp((c.b-c.r)*2.6,0.,1.)*step(u.y,.655);vec3 sk=mix(vec3(.30,.44,.66),vec3(1.0,.62,.42),smoothstep(.02,.62,u.y));c=mix(c,sk*(.55+.5*m+.0),bl*.72);c*=mix(vec3(.98,.95,.98),vec3(1.32,1.0,.74),w);c+=w*vec3(.13,.058,.018);if(u.y>.655)c*=mix(1.,.80,smoothstep(.66,.95,u.y));return c;}
vec3 outside(vec2 u,float l){u.x=clamp(u.x,.001,.999);u.y=clamp(u.y,.001,.999);if(dawn>.999)return morning(u,l);vec3 n=night(u,l);if(dawn<.001)return n;float d=smoothstep(.25,1.,dawn);return mix(n*(1.+dawn*vec3(2.6,2.3,2.4)),morning(u,l)*mix(vec3(.25,.27,.36),vec3(1),d),smoothstep(.10,.85,dawn));}
/* water on the pane: standing drops, runners pushed by the wind, and sheets of water */
vec3 drops(vec2 P){vec2 n=vec2(0);float cl=0.;
  for(int i=0;i<2;i++){float s=i==0?.021:.036;vec2 q=P/s+float(i)*13.7,e=floor(q);vec2 r=h2(e);float life=fract(r.x*7.+T*(.25+.3*r.y));float rad=(.10+.26*r.y)*smoothstep(0.,.12,life)*smoothstep(1.,.75,life)*step(.35,r.x)*min(1.,rain*1.5+.0);if(rad<.03)continue;vec2 d=fract(q)-.5-(r-.5)*.4;float a=smoothstep(rad,rad*.6,length(d));n+=d/max(rad,.02)*a*.9;cl=max(cl,a);}
  for(int i=0;i<3;i++){float z=float(i),wd=.050+.021*z;vec2 q=vec2(P.x-P.y*-.30,P.y);float c=floor(q.x/wd),r=h1(vec2(c,z*9.+2.)),sp=.45+.75*r;float y=q.y+T*sp+.10*sin(T*(2.+3.*r)+r*30.);float ln=.62+.5*r,e=floor(y/ln+r*9.),f=fract(y/ln+r*9.);float r2=h1(vec2(c*3.1+z,e));if(r2<.35)continue;
    float x=(fract(q.x/wd)-.5)*wd-(r2-.5)*wd*.45-.0035*sin(q.y*38.+r2*20.);float R=(.0055+.005*r2)*min(1.,rain*1.3);vec2 d=vec2(x,(f-.12)*ln*.62);if(R<.0006)continue;float a=smoothstep(R,R*.55,length(d));n+=d/R*a;
    float tr=smoothstep(.12,.16,f)*smoothstep(1.,.3,f)*smoothstep(R*.8,R*.3,abs(x));n+=vec2(x/max(R,.001)*.55,0.)*tr;cl=max(cl,max(a,tr*.8));}
  return vec3(n,cl*step(.001,rain));}
vec2 V(vec2 P){return vw.xy+vec2(P.x,-P.y)*vec2(vw.z/AS,vw.z);}
vec3 warm=vec3(1.,.50,.17);
float shine(vec3 P,vec3 N){vec3 L=vec3(cx,burn+.075,-.012)-P;float d=dot(L,L);return max(0.,dot(N,normalize(L))*.85+.15)/(d+.035);}
vec3 wax_(vec2 q,float l){return vec3(0);}
/* the candle: the wax gets shorter, the flame stays the same */
vec4 candle(vec2 q,float l){const float w=.082;vec4 r=vec4(0);float top=burn;vec2 a=vec2(q.x/w+.5,(top+.004-q.y)/(w*2.233));float b=smoothstep(-.0009,.0009,q.y+.0062*sqrt(max(0.,1.-pow(q.x/(w*.475),2.))));
  if(a.x>0.&&a.x<1.&&a.y>0.){a.y=min(a.y,.96);r=pre(textureLod(wax,a,l));float d=top-q.y,cy=clamp(q.x/(w*.48),-1.,1.),rd=sqrt(1.-cy*cy);vec3 al=r.rgb/max(r.a,.01);
    vec3 e=al*(lit*(vec3(2.1,.86,.24)*exp(-max(d,0.)/.030)+vec3(.30,.095,.018)*exp(-max(d,0.)/.085))*(.55+.45*rd));
    e+=al*(fl*vec3(.30,.36,.48)*(.25+.75*smoothstep(-.6,1.,cy))+dawn*vec3(.62,.58,.52)*(.42+.58*smoothstep(.95,-.2,-cy))*(.5+.5*rd)+vec3(.010,.009,.010));r.rgb=e*r.a;r*=b;}
  /* the wick */float wk=smoothstep(.0016,.0008,abs(q.x+.0002-.0012*sin((q.y-top)*300.)))*bx(q.y,top-.004,top+.017,.0012);wk*=1.-lit*.8;r=vec4(vec3(.006)*wk,wk)+r*(1.-wk);
  return r;}
vec3 fire(vec2 q){vec2 a=vec2(q.x/.0965+.512,1.-(q.y-burn+.0025)/.1313);vec3 c=vec3(0);if(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.)c=li(textureLod(flame,a,0.).rgb)*3.0;return c*lit;}
vec3 halo(vec2 q){float d=length(q-vec2(0,burn+.06));return lit*vec3(1.,.44,.12)*(.11*exp(-d/.035)+.030*exp(-d/.15));}
vec4 mugs(vec2 q,float l){const float w=.225;vec2 a=vec2(q.x/w+.5,1.-(q.y+.026)/(w*.7241));vec4 r=vec4(0);if(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.){r=pre(textureLod(cup,a,l));r.rgb*=(dawn*vec3(.98,.94,.88)*1.05+lit*.10*warm*2.+vec3(.004))*mix(.8,1.1,a.x);}return r*mug;}
vec4 nut(vec2 P,float l){vec2 d=(P-co.xy)/co.z;float c=cos(co.w),s=sin(co.w);d=vec2(c*d.x-s*d.y,s*d.x+c*d.y);vec2 a=d*vec2(.5,-.473)+.5;if(co.z<.001||a.x<0.||a.x>1.||a.y<0.||a.y>1.)return vec4(0);vec4 r=pre(textureLod(coco,a,l));vec2 e=(P-co.xy)/co.z;float sh=.35+.65*smoothstep(-1.,.9,e.y*.8+e.x*.3);r.rgb*=(vec3(.07,.06,.055)+fl*vec3(.55,.62,.8)+dawn*vec3(.62,.55,.47)+lit*vec3(.05,.032,.018))*sh;return r;}
vec3 paint(vec2 q,float l){float a=exp2(-max(0.,l-1.));return vec3(1.+(no(q*vec2(9.,11.))-.5)*.05+(no(q*vec2(46.,58.))-.5)*.045*a+(no(q*210.)-.5)*.05*a*a);}
void main(){
  vec2 s=v*2.-1.;vec3 C=p,D=vec3(s*k+o,1.);vec3 col;float t0=-C.z;vec3 P=C+D*t0;       /* the wall is z=0 */
  float hw=W.x+.045,hh=W.y+.045,pl=max(0.,log2(t0/px*900.));
  vec3 amb=vec3(.0022,.0026,.0034)+fl*vec3(.010,.013,.020),sun=dawn*vec3(1.);
  float ts=(ZS-C.z);vec3 S=C+D*ts;bool done=false;float sx=hw+.075;
  float tt=D.y<0.?-C.y/D.y:1e5;vec3 Q=C+D*tt;
  vec3 wc=vec3(.80,.765,.70);
  if(S.y<0.&&S.y>-.042&&abs(S.x)<sx){ /* the nose of the sill */float y=-S.y/.042;float rr=smoothstep(0.,.18,y)*smoothstep(1.,.85,y);col=vec3(.86,.85,.82)*paint(S.xy*.7,pl)*(amb*1.5+sun*.33*mix(1.35,.85,y)+warm*shine(S,vec3(0,.5,-.86))*.0065*lit);col*=.75+.25*rr;col=mix(col*2.2,col,smoothstep(.0,.14,y));done=true;}
  else if(Q.z>ZS&&Q.z<ZG&&(Q.z<0.?abs(Q.x)<sx:abs(Q.x)<hw)&&D.y<0.){ /* its top */
    float cl=length((Q.xz-vec2(cx,-.012))*vec2(1.,1.));vec3 a=vec3(.88,.87,.84)*paint(Q.xz*.8,pl);
    vec3 e=amb*2.+fl*vec3(.12,.15,.2)*smoothstep(-.12,.13,Q.z)+sun*vec3(.86,.78,.68)*(.42+.55*smoothstep(-.12,.13,Q.z));e+=lit*warm*(.020/(cl*cl+.03))*smoothstep(.02,.06,cl);
    e*=1.-.75*smoothstep(.062,.036,cl);vec2 m=(Q.xz-vec2(mx,-.02))/vec2(.13,.085);e*=1.-mug*.60*smoothstep(1.12,.55,length(m-vec2(.0,.1)));
    col=a*e;/* gloss */vec3 R=vec3(D.x,-D.y,1.);float tz=ZG-Q.z;vec3 G=Q+R*tz;vec2 gv=V(vec2(G.x,G.y-W.y*.5));col+=outside(gv,5.)*.10*step(abs(G.x),W.x);float tc=(-.012-Q.z);if(tc>0.){vec3 M=Q+R*tc;vec3 f=fire(vec2(M.x-cx,M.y))+halo(vec2(M.x-cx,M.y))*2.;col+=f*.07;}
    done=true;}
  else if(abs(P.x)>hw||P.y>hh||P.y<-.0){ /* the wall */
    float d=length(max(abs(P.xy-vec2(0,W.y*.5))-vec2(hw,hh*.5),0.));vec3 a=wc*paint(P.xy*.55,pl);
    vec3 e=amb+warm*lit*.0105*shine(P,vec3(0,0,-1))+sun*vec3(.150,.140,.130)*(.62+.75*exp(-d/.30));if(P.y<0.){float q=-P.y;e*=1.-.62*exp(-q/.10)*smoothstep(sx+.05,sx-.02,abs(P.x));}
    col=a*e;float ed=min(abs(abs(P.x)-hw)+step(P.y,0.)*9.+step(hh,P.y)*9.,abs(P.y-hh)+step(hw,abs(P.x))*9.);col*=1.+.5*exp(-ed/.004)*step(0.,P.y);done=true;}
  if(!done){ /* inside the opening */
    float tx=abs(D.x)>1e-5?((D.x>0.?hw:-hw)-C.x)/D.x:1e5,ty=D.y>0.?(hh-C.y)/D.y:1e5,tg=ZG-C.z,tm=min(tx,ty);
    if(tm<tg){vec3 R=C+D*tm;vec3 N=tm==tx?vec3(-sign(D.x),0,0):vec3(0,-1,0);float z=R.z/ZG;vec3 a=wc*1.04*paint((tm==tx?R.zy:R.xz)*.55,pl);col=a*(amb*2.+fl*vec3(.20,.25,.34)*(.3+.7*z)+warm*lit*.010*shine(R,N)+sun*vec3(.80,.74,.66)*(.45+.55*z)*(tm==tx?1.:.55));}
    else{vec3 G=C+D*tg;vec2 q=abs(G.xy-vec2(0,W.y*.5))-vec2(W.x,W.y*.5);float e=max(q.x,q.y);
      if(e>0.){ /* white aluminum */
        float x=e/.045;vec2 n=q.x>q.y?vec2(-sign(G.x),0):vec2(0,-sign(G.y-W.y*.5));float st=smoothstep(.30,.34,x)*smoothstep(.62,.58,x);float b=mix(.86,1.,st)-.45*smoothstep(.045,.0,abs(x-.32))-.35*smoothstep(.05,.0,abs(x-.62))-.6*smoothstep(.12,.0,x);
        col=vec3(.84,.85,.85)*b*(amb*2.+fl*vec3(.14,.17,.23)*(1.-x)+warm*lit*.010*shine(G,normalize(vec3(n*.6,-.8)))+sun*vec3(.42,.41,.40)*(1.+.35*dot(n,vec2(0,1))));}
      else{ /* the pane */
        vec2 g=G.xy;vec3 w=vec3(0);vec2 of=vec2(0);float lo=max(0.,log2(1100.*vw.z*tg/px));
        if(rain>.002){w=drops(g);float sh=no(vec2(g.x*5.-T*1.1,g.y*3.+T*2.6))-.5,s2=no(vec2(g.x*17.-T*2.,g.y*6.+T*5.))-.5;of=vec2(sh*.030+s2*.012,s2*.016)*rain*(.6+.6*wind);of+=-w.xy*.030;lo+=mix(1.5,.0,w.z)*min(1.,rain*1.2);}
        vec2 cu=vec2(.55,.37)+vec2(g.x-im.x,im.y-g.y)/(vec2(1.2,1.3)*cs);vec3 k3=vec3(0,0,.5);float gr=0.;if(cr>0.&&cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.){float dd=length(g-im.xy);gr=smoothstep(cr,cr*.86-.004,dd);k3=textureLod(crack,cu,max(0.,log2(1280./cs*tg/px)-.45)).rgb;k3.b=mix(.5,k3.b,gr);k3.rg*=gr;}
        float sd=k3.b-.5;of+=vec2(sd*.030,sd*.018);
        vec2 u=V(vec2(g.x+(g.x-C.x)*.10,g.y-W.y*.5+(g.y-C.y)*.10)+of);
        col=outside(u,lo);vec4 nn=nut(g+of*.35,max(0.,log2(512./(co.z*2.)*tg/px))+hit*2.2);col=col*(1.-nn.a)+nn.rgb;
        col*=1.+sd*.55;float hz=(.30*fl+.055+dawn*.9);
        /* the pane remembers the hit: bright and dark edges */
        float rg=k3.r,dg=k3.g;float ang=atan(g.y-im.y,g.x-im.x);float gl=.55+.45*sin(ang*3.+1.2+C.x*9.);vec3 cl2=mix(vec3(.10,.115,.13)*(1.+9.*fl),vec3(1.0,.97,.92),dawn)+lit*warm*.22*exp(-length(g-vec2(cx,burn))*1.3);col=mix(col,col*.35,dg*mix(.8,.62,dawn));col+=rg*cl2*(.55+.75*gl)*mix(1.,.72,dawn);col+=gr*(.0025*(1.-dawn)+.012*dawn)*vec3(1.)*smoothstep(.3,.0,length(g-im.xy)/cs);
        col+=w.z*(.0035+.05*fl)*vec3(.8,.95,1.1)*smoothstep(.2,1.,w.y*.6+.5)*(1.-dawn);
        /* the room on the glass at night: only the candle */
        vec2 r2=vec2(g.x-cx-.085-(g.x-C.x)*.10,g.y-(g.y-C.y)*.12-.004);r2+=of*.10;col+=(fire(r2)*.05+halo(r2)*.55)*(1.-.4*w.z);
        /* its edge */col*=1.-.55*smoothstep(-.016,.0,e);col+=sun*.0;
      }}}
  /* what stands on the sill */
  float tc=-.012-C.z;vec3 K=C+D*tc;vec2 q=vec2(K.x-cx,K.y);vec4 c=candle(q,max(0.,log2(365./.082*tc/px)));col=col*(1.-c.a)+c.rgb;
  tc=-.03-C.z;K=C+D*tc;c=mugs(vec2(K.x-mx,K.y),max(0.,log2(900./.225*tc/px)));col=col*(1.-c.a)+c.rgb;
  tc=-.012-C.z;K=C+D*tc;q=vec2(K.x-cx,K.y);vec3 f=fire(q);col=col*(1.-min(.9,f.g*.6))+f+halo(q);
  if(mug>.0){vec2 m=vec2(K.x-mx+.028,K.y-.140);if(m.y>0.&&m.y<.22&&abs(m.x)<.09){float a=no(vec2(m.x*34.+sin(m.y*24.-T*1.6)*1.1,m.y*13.-T*1.15));a=smoothstep(.45,.95,a)*smoothstep(.0,.03,m.y)*smoothstep(.21,.04,m.y)*smoothstep(.065,.015,abs(m.x+.014*sin(m.y*20.-T*1.4)));col+=a*mug*dawn*.09*vec3(1.,.97,.93);}}
  col*=mix(1.75,1.0,dawn);col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(1./2.2));vec2 vg=v-.5;col*=1.-mix(.5,.2,dawn)*dot(vg,vg);
  col+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.018;O=vec4(col,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al, rep) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.pixelStorei(37441, !!al); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, rep ? 33648 : 33071); g.texParameteri(3553, 10243, rep ? 33648 : 33071); }
    var N = ["day", "crown", "trunk", "ground", "storm", "crack", "wax", "flame", "coco", "cup"], AL = { crown: 1, trunk: 1, wax: 1, coco: 1, cup: 1 }, RE = { storm: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function f1(k, x) { if (U[k]) g.uniform1f(U[k], x); }
    function draw(s) {
      var a = w / h, wd = a > 1, kx, ky; if (wd) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; var mx = 1.52 * s.k / .33 * .47; if (ky > mx) { ky = mx; kx = ky * a; } }
      g.uniform3f(U.p, s.x, s.y, s.z); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform2f(U.W, s.W[0], s.W[1]); g.uniform4fv(U.vw, s.vw); g.uniform4fv(U.im, s.im); g.uniform4fv(U.co, s.co);
      ["T", "wind", "rain", "dawn", "fl", "hit", "cr", "burn", "lit", "mug", "cx", "mx", "cs"].forEach(function (k) { f1(k, s[k]); }); f1("px", o.canvas.height / (2 * ky)); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f], RE[f]); g.uniform1i(U[f], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function flash(t) { var a = 0;[[.9, .75], [4.75, .5], [7.02, 1], [10.1, .55]].forEach(function (f) { var d = t - f[0]; if (d > 0 && d < 1.1) a += f[1] * (Math.exp(-d * 9) + .7 * Math.exp(-Math.abs(d - .22) * 16) * (d > .1 ? 1 : 0)); }); return a; }
  var HIT = 7;
  function at(t, wd) {
    var Wx = wd ? 1.02 : .60, Wy = wd ? 1.5 : 1.72, im = wd ? [.42, .92] : [.12, 1.08], r = .088, rest = wd ? [.70, r * .93] : [.385, r * .93], d = t - HIT, co = [0, 0, 0, 0];
    /* the coconut: out of the dark, against the glass, down to the ledge outside, two small bounces */
    if (d > -.62) { if (d < 0) { var q = 1 + d / .62, z = 1 / (1 + 7 * (1 - q)); co = [im[0] - .75 * (1 - q), im[1] + .42 * Math.sin(q * 1.9) * (1 - q), r * 1.12 * z, 3 - 9 * (1 - q)]; } else { var D0 = im[1] - rest[1], tf = Math.sqrt(2 * D0 / 5.2), y, u = Math.min(1, d / (tf + .95)); if (d < .05) y = im[1]; else { var e = d - .05; if (e < tf) y = im[1] - 2.6 * e * e; else if (e < tf + .42) { e -= tf; y = rest[1] + 1.05 * e - 2.5 * e * e; } else if (e < tf + .68) { e -= tf + .42; y = rest[1] + .5 * e - 1.92 * e * e; } else y = rest[1]; } var m = 1 - Math.pow(1 - u, 2); co = [im[0] + (rest[0] - im[0]) * m, Math.max(y, rest[1]), r, 3 - 2.6 * m]; } }
    var dawn = key(t, [[11.6, 0], [16.6, 1]]), jolt = d > 0 && d < .7 ? Math.exp(-d * 8) * Math.sin(d * 70) * .010 : 0, fast = t > 10.8 ? Math.pow(Math.min(t, 13.6) - 10.8, 2) * 1.1 : 0;
    var close = key(t, [[2.7, 0], [4.6, 1], [5.8, 1], [6.9, 0]]), crack = key(t, [[9, 0], [10.6, 1], [11, 1], [13.4, 0]]), cx = wd ? -.50 : -.33, D = wd ? 2.6 : 2.5;
    return { T: t + fast, wind: 1 - key(t, [[11.6, 0], [14.2, 1]]) + .012, rain: 1 - key(t, [[11.4, 0], [13.6, 1]]), dawn: dawn, fl: flash(t), hit: d < 0 && d > -.62 ? 1 : d >= 0 && d < .9 ? .45 : 0, cr: d < 0 ? 0 : (.10 + 1.7 * (1 - Math.exp(-d * 16)) + .05 * d) * (wd ? 1.5 : 1.2),
      burn: key(t, [[0, .262], [2, .258], [10.4, .235], [13.3, .05]]) , lit: 1 - key(t, [[12.9, 0], [13.6, 1]]), mug: key(t, [[12.5, 0], [13.1, 1]]), cx: cx, mx: wd ? .02 : .06, cs: wd ? 1.75 : 1.4, im: [im[0], im[1], 0, 0], co: co, W: [Wx, Wy],
      vw: wd ? [.497, .412, .400, 0] : [.545, .455, .500, 0],
      x: (wd ? 0 : 0) + close * cx * .55 + crack * im[0] * .6, y: .82 + jolt + close * -.42 + crack * (wd ? .12 : .02), z: -D + close * (wd ? .85 : .75) + crack * (wd ? .42 : .7) + .10 * (1 - Math.min(1, t / 3)) * -1, k: wd ? .40 : .272, ox: wd ? -.34 + .0 * close : 0, oy: (wd ? -.05 : -.30) + close * (wd ? .03 : .10) + crack * (wd ? .05 : -.06) };
  }
  W.SebaPane = { create: create, at: at, end: 16.8 };
})(window);
