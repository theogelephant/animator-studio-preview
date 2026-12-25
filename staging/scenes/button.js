/* scenes/button.js: one shirt button after Christmas dinner. It holds, it holds, the threads go one by one, and it flies. Then a needle with red thread, and two fingers more of room.
   The linen and the button are real photos. The shirt is worked out in metres: how the cloth pulls from every button, how the front opens, the light on the folds.
   SebaButton.create({canvas, base}).start() then draw(SebaButton.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,fly;uniform float px,T,S,P,br,old,red,on,nee,sew;uniform sampler2D linen_,knob_;
  const float D=.090,PW=.0185,BR=.0112;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
  /* how far each side of the front is pulled away from the middle */
  float gap(float y){float s=sin(3.14159*y/D);float a=S*.0265*s*s*exp(-y*y/.045);float c=abs(y)<D?cos(1.5708*y/D):0.;return max(a*(1.-P),P*.056*c*c+a*.55*step(D,abs(y)));}
  /* pulls that fan out from one button */
  float fan(vec2 d,float side){float r=length(d);float ph=atan(d.y,abs(d.x)+.004);return cos(ph*15.+sin(r*60.)*.35)*exp(-ph*ph*1.5)*smoothstep(.006,.026,r)*exp(-r/.075);}
  float H(vec2 p,vec2 c){float hh=.0026*fb(p*vec2(11.,6.)+3.)+.0015*fb(vec2(p.x*24.+p.y*9.,p.y*7.)+9.);float f=0.;
    for(int i=-3;i<=3;i++){float b=float(i)*D;float w=i==0?(1.-P)*on:1.+P*.5*step(abs(float(i)),1.5);f+=w*fan(p-vec2(0.,b),1.);}
    hh+=S*.00125*f;hh+=P*.0011*sin(p.y*210.*(1.-.0*abs(p.x))+sin(p.x*30.)*1.2)*exp(-abs(p.x)/.05)*exp(-pow((abs(p.y)-D)/.035,2.));return hh;}
  vec3 cloth(vec2 p,vec2 c,float up,float e1){
    vec2 q=c/.0092;vec2 lk=texture(linen_,vec2(c.x,c.y)*9.5).rr;float li=lk.x;float lf=px*.0001;float yn=texture(linen_,c.yx*9.5+.37).r;
    float cx=smoothstep(.46,.54,abs(fract(q.x*.5)-.5)*2.),cy=smoothstep(.46,.54,abs(fract(q.y*.5)-.5)*2.);
    float k=(cx+cy)*.5;vec3 wh=vec3(.90,.895,.87),bl=vec3(.105,.200,.40);float th=smoothstep(.35,.65,li);float mm=k<.25?0.:k>.75?1.:mix(.38,.64,th);vec3 al=mix(wh,bl,mm);al*=.70+.60*li;al*=.94+.12*yn;return al;}
  float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
  float seg(vec2 p,vec2 a,vec2 b,out float h){vec2 d=b-a;h=clamp(dot(p-a,d)/max(dot(d,d),1e-9),0.,1.);return length(p-a-d*h);}
  const vec2 H1=vec2(-.187,.180),H2=vec2(.145,-.252);
  void knob(inout vec3 c,vec2 p,vec2 at,float r,float rot,float tilt,float shd,float oldN,float redN,vec3 thc){
    float e=1./px;vec2 q=(p-at)/r;float cs=cos(rot),sn=sin(rot);
    if(shd>0.){vec2 z=(p-at+vec2(.0030,.0040)*shd)/r;float d=length(z);c*=1.-.62*(1.-smoothstep(.80,1.05+.30*shd,d));}
    q=mat2(cs,sn,-sn,cs)*q;q.y/=max(cos(tilt),.12);vec2 u=q*vec2(1.,-1.)/2.12+.5;
    if(inb(u)>.5){vec4 k=textureLod(knob_,u,log2(max(1.,700./2.12*e/r)));float d=length(q);vec3 b=k.rgb;b*=1.+.35*smoothstep(.80,.93,d)*(1.-smoothstep(.95,1.,d))*dot(normalize(mat2(cs,-sn,sn,cs)*q+1e-5),vec2(.55,.75));b+=vec3(.10,.095,.09)*exp(-pow(length(mat2(cs,-sn,sn,cs)*q-vec2(.25,.42))/.42,2.));b*=1.+.6*sin(tilt)*q.y;c=mix(c,b,k.a);
      float n=oldN+redN;for(float i=0.;i<6.;i+=1.){if(i>=n)break;vec2 o=vec2(-.79,-.61)*(i-2.5)*.032;float hh;float w=.036;float dd=seg(q,H1+o,H2+o,hh);bool rd=i>=oldN;float m=1.-smoothstep(w-e/r*.6,w+e/r*.6,dd);vec2 ax=normalize(H2-H1);float sd=dot(q-H1-o,vec2(-ax.y,ax.x))/w;float tw=.80+.28*sin(hh*42.+sd*2.2);vec3 tc=(rd?vec3(.80,.09,.10):thc)*tw*(1.05-.5*sd*sd);c*=1.-.25*(1.-smoothstep(w,w*2.,dd))*(1.-m);c=mix(c,tc,m);}}}
  void main(){vec2 p=F.xy+v*F.zw;float e=max(1./px,.00012);p.y+=0.;
    vec3 L=normalize(vec3(.52,.50,.62));float G=gap(p.y),e1=-PW+G,e2=PW-G;vec3 c;
    float bl=.5+.5*br;vec2 bn=vec2(p.x*(4.2+.5*br+1.6*S),(p.y+.01)*(2.6+.4*br+1.2*S));
    if(p.x>e1||p.x<e2){bool up=p.x>e1;float dp=up?G*exp(-(p.x-e1)/.085):-G*exp(-(e2-p.x)/.085);vec2 cc=vec2(p.x-dp,p.y+(p.y>0.?1.:-1.)*G*.10*exp(-abs(p.x)/.05));
      vec2 X=vec2(e,0.);float h0=H(p,cc),hx=H(p+X.xy,cc),hy=H(p+X.yx,cc);vec2 gd=vec2(h0-hx,h0-hy)/e;
      vec3 al=cloth(p,cc,up?1.:0.,e1);
      /* the strip with the buttons: two lines of stitches and a fold */
      float pl=1.;if(up){float x=cc.x;float r1=(x+PW)/.0016;gd.x-=.9*exp(-r1*1.4);float ln=min(abs(x+.0140),abs(x-.0150));float st=smoothstep(.34,.30,abs(fract(p.y/.0030)-.5));float g1=exp(-pow(ln/.0010,2.));gd.x+=.35*sign(min(abs(x+.0140),9.)-abs(x-.0150))*0.;pl*=1.-.20*g1;al=mix(al,vec3(.86,.86,.84),st*(1.-smoothstep(.00026,.00026+e,ln))*.9);
        float fd=x-.0185;gd.x+=.55*exp(-pow(fd/.0011,2.));pl*=1.-.34*exp(-max(fd,0.)/.0013)*step(0.,fd);
        /* buttonholes */
        float yy=mod(p.y+D*.5,D)-D*.5;vec2 hq=vec2(x,yy);float hd=max(abs(hq.x)-.0006-.0012*P*(1.-step(D*.5,abs(p.y))),abs(hq.y)-.0088);float zig=.0017+.0003*sin(p.y*9000.);al=mix(al,vec3(.80,.81,.82)*(.8+.25*sin(p.y*7000.)),(1.-smoothstep(zig,zig+e,hd)));al=mix(al,vec3(.03,.04,.06),1.-smoothstep(-e,e,hd));
      } else {float sd=e1-p.x;pl*=1.-.55*exp(-max(sd,0.)/(.004+.010*G/.05));if(p.x>e2-.0010)gd.x+=.8;}
      vec3 N=normalize(vec3(bn+gd*1.15,1.));float df=max(dot(N,L),0.)/L.z;float ao=clamp(1.+(h0-.0021)*42.,.72,1.12);
      c=al*(vec3(.30,.33,.40)*ao+vec3(1.02,.95,.84)*.70*pow(df,1.25)*pl)*mix(1.,pl,.5);float gz=pow(max(dot(normalize(vec3(N.xy,N.z*.9)),normalize(L+vec3(0.,0.,1.))),0.),14.);c+=vec3(.05,.05,.045)*gz;
      if(!up&&P>.0&&old<9.){float hh;float d=1.;for(int i=0;i<5;i++){float f=float(i);vec2 a=vec2(-G*.93,.0);vec2 b=a+vec2(cos(f*1.9+.4),sin(f*1.9+.4))*(.004+.003*h1(vec2(f,2.)));d=min(d,seg(p,a,b,hh)-.00028);}c=mix(c,vec3(.80,.80,.78),(1.-smoothstep(-e,e,d))*smoothstep(.3,.6,P));}
    } else {
      /* what is under the shirt */
      float w=min(p.x-e2,e1-p.x);float rb=cos(p.x*2.*3.14159/.0032);float li=texture(linen_,p*14.).r;vec3 al=vec3(.93,.92,.89)*(.90+.10*li+.10*rb);vec3 N=normalize(vec3(p*3.2+vec2(-.22*sin(p.x*2.*3.14159/.0032),0.),1.));float df=max(dot(N,L),0.)/L.z;c=al*(vec3(.30,.32,.38)+vec3(1.02,.95,.84)*.66*df);c*=1.-.62*exp(-max(e1-p.x,0.)/.010);c*=1.-.40*exp(-max(p.x-e2,0.)/.005);}
    /* the other buttons */
    for(int i=-3;i<=3;i++){if(i==0)continue;float b=float(i)*D;if(abs(p.y-b)<.02&&abs(p.x)<.02){float sh=1.+S*.5;knob(c,p,vec2(-S*.0006,b),BR,float(i)*1.7+.4,0.,sh,3.,0.,vec3(.80,.80,.77));}}
    if(on>0.){float j=smoothstep(.75,1.,S)*(1.-P);vec2 at=vec2(-S*.0012+j*.00022*sin(T*71.),j*.00018*sin(T*83.));if(old+red<8.){float z=1.+(1.-on)*.9;if(length(p-at)<.03*z){vec3 k=c;knob(k,p,at,BR*z,j*.05*sin(T*37.)+(1.-on)*1.2,S*.22,1.+S*1.1+(1.-on)*4.,old,red,vec3(.80,.80,.77));c=mix(c,k,smoothstep(0.,.35,on));}
        /* a thread that gave up */
        float lost=3.-old;if(red<.5)for(float i=0.;i<lost;i+=1.){float hh;vec2 a=at+H1*BR+vec2(i*.0006,0.);vec2 b=a+vec2(-.0050-i*.0012,.0026+i*.0034+.0006*sin(T*5.+i));vec2 md=(a+b)*.5+vec2(.0008,.0022);float d=1.;vec2 pr=a;for(int q=1;q<=8;q++){float u=float(q)/8.;vec2 z=mix(mix(a,md,u),mix(md,b,u),u)+vec2(.00025*sin(u*9.+i*2.),0.);d=min(d,seg(p,pr,z,hh)*(1.+u*.5));pr=z;}d-=.00019;c=mix(c,vec3(.78,.78,.74),1.-smoothstep(-e*.7,e*.7,d));}}}
    /* the needle and its thread */
    if(sew>0.){float k=floor(nee),f=fract(nee);bool dn=mod(k,2.)<.5;vec2 hp=(dn?H1:H2)*BR;vec2 d=normalize(dn?vec2(-.72,.62):vec2(.80,.56));float len=.043;float s0=mix(-.050,.052,f*f*(3.-2.*f));
      /* dn: comes in from the lower right and goes under. up: comes out and leaves to the upper right */
      vec2 ta=dn?hp-d*(-min(s0,0.)):hp+d*clamp(s0+.012,0.,.2);vec2 tb=dn?hp-d*(len-s0):hp+d*clamp(s0+.012-len,0.,.2);bool vis=dn?(len-s0)>0.:(s0+.012)>0.;
      vec2 far=dn?vec2(.13,-.10):vec2(.17,.05);vec2 st=dn?(vis?tb:hp):hp;if(!dn&&s0+.012-len>0.)st=tb;float hh,md=1.;vec2 pr=st;vec2 cp=st+(far-st)*.45+vec2(.0,dn?-.030:-.035);if(!dn&&s0+.012-len<=0.)md=1.;else for(int i=1;i<=12;i++){float u=float(i)/12.;vec2 q=mix(mix(st,cp,u),mix(cp,far,u),u);md=min(md,seg(p,pr,q,hh));pr=q;}
      if(!dn&&s0+.012-len>0.){md=min(md,seg(p,hp,tb,hh));}
      c*=1.-.28*(1.-smoothstep(.0,.0022,md));float rm=1.-smoothstep(.00042-e*.6,.00042+e*.6,md);c=mix(c,vec3(.80,.09,.10)*(.85+.3*sin((p.x+p.y)*5200.)),rm*sew);
      if(vis){float sd=seg(p+vec2(.0022,.003),ta,tb,hh);c*=1.-.35*(1.-smoothstep(.0,.0024,sd));float dd=seg(p,ta,tb,hh);float w=.00082*smoothstep(-.02,.30,dn?hh:hh)+.00012;float m=1.-smoothstep(w-e*.6,w+e*.6,dd);vec2 n2=vec2(-d.y,d.x);float x=dot(p-ta,n2)/w;vec3 mt=mix(vec3(.34,.36,.40),vec3(1.05,1.06,1.08),exp(-pow((x-.25)/.35,2.)))+.12*exp(-pow((x+.55)/.2,2.));float ey=smoothstep(.90,.915,hh)*(1.-smoothstep(.965,.98,hh))*(1.-smoothstep(.30,.45,abs(x)));mt=mix(mt,vec3(.06),ey);c=mix(c,mt,m*sew);}}
    c=mix(c,c*c*(3.-2.*c),.25);
    vec2 z2=v-.5;c*=1.-.42*dot(z2,z2)*1.4;
    if(fly.w>0.&&fly.z<30.){float sh=max(0.,1.-fly.w*3.);vec3 k=c;knob(k,p,fly.xy,BR*fly.z,fly.w*7.,.95*sin(fly.w*8.),sh*3.,0.,0.,vec3(.8));c=k;}
    O=vec4(c,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["linen", "knob"], RP = { linen: 1 }, AL = { knob: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw * s.ax, s.y - kh * (1 - s.ay), kw, kh); g.uniform1f(U.px, o.canvas.width / kw);
      g.uniform4f(U.fly, s.fly[0], s.fly[1], s.fly[2], s.fly[3]); ["T", "S", "P", "br", "old", "red", "on", "nee", "sew"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function at(t, wd) {
    var pop = 8.6, f = t - pop, S = key(t, [[0, .12], [2.7, .16], [3.5, .42], [4.1, .38], [4.9, .68], [5.4, .63], [6.5, .86], [6.9, .82], [8.2, 1], [8.6, 1], [10.9, .5], [12, .06], [99, .06]]);
    var P = f < 0 ? 0 : t < 10.8 ? 1 + .22 * Math.exp(-f * 5) * Math.sin(f * 24) - Math.exp(-f * 26) : 1 - sm((t - 10.8) / 1.1); P = Math.max(0, Math.min(1.15, P));
    var bv = t < 6.2 || t > 11 ? Math.sin(t * 1.7) : .0, n = (t - 12.3) / .52, old = t < 7.35 ? 3 : t < 7.95 ? 2 : t < 8.6 ? 1 : 0;
    var on = t < pop ? 1 : sm((t - 11.75) / .4), red = n < 0 ? 0 : Math.min(4, Math.floor((n) / 1 + .35)), sew = n > -0.1 && n < 6 ? 1 : 0;
    var sk = f > 0 && f < .5 ? .0035 * Math.exp(-f * 9) * Math.sin(f * 70) : 0;
    var K = wd ? { w: [[0, .46], [2.8, .44], [4.2, .36], [5.6, .33], [6.8, .17], [8.5, .15], [9.1, .34], [10.8, .33], [12.0, .125], [15.2, .12], [16.6, .40], [18, .39]], y: [[0, -.01], [99, -.01]] }
      : { w: [[0, .235], [2.8, .225], [4.2, .185], [5.6, .175], [6.8, .078], [8.5, .068], [9.1, .175], [10.8, .165], [12.0, .066], [15.2, .062], [16.6, .20], [18, .19]], y: [[0, 0], [99, 0]] };
    return { t: t, T: t, S: S, P: P, br: bv, old: t < pop ? old : 0, red: red, on: on, nee: Math.max(0, n), sew: sew, fly: f > 0 && f < 1.1 ? [.004 + .055 * f + .05 * f * f, .02 * f + .05 * f * f, 1 + 1.6 * f + 11 * f * f * f, f] : [0, 0, 1, 0],
      w: key(t, K.w), x: sk, y: key(t, K.y) + sk * .6, ax: wd ? .68 : .5, ay: wd ? .48 : .36 };
  }
  W.SebaButton = { create: create, at: at, end: 17.2 };
})(window);
