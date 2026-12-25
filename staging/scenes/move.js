/* scenes/move.js: grandma's sofa never moves on the screen, the city moves behind it. One long ride sideways through three real places built in meters: the old room (its photo is the back wall),
   the street (one long photo of the facades standing on its own ground seen from above) and the new room. The rooms are cut open like a film set, so the edge of each wall goes by behind the sofa.
   The truck carries the business name, painted on its side.
   SebaMove.create({canvas, base, name, font}).start() then draw({x: camera along the street, z: camera forward, y: eye height, k: field of view, u: look up/down, ox: the sofa's place across the picture,
   tr: where the truck is, g: evening 0..1, s: sun in the new room 0..1, by: a small bump}) */
(function (W) {
  "use strict";
  var FS = "#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D so,tr,bx,ow,nw,st,gr,pl,nm;uniform vec3 p;uniform vec2 k;uniform float u,ox,trx,g,sun,by,px,xs;" +
    "const float A=4.3,B=22.3,ZP=4.4,ZW=5.6,H=2.45;" +
    "vec3 li(vec3 c){return pow(c,vec3(2.2));}float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}float fo(float a){return 1.-abs(1.-mod(a,2.));}" +
    "float bxs(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*smoothstep(b+s,b-s,x);}" +
    /* the window light of the new room: the same panes fall on the wall, on the floor and across the sofa */
    "float pane(vec3 P){vec3 S=vec3(.62,-.40,1.);float d=P.z+1.;vec2 q=P.xy-S.xy*d-vec2(B-.35,0.);float s=.035;float a=bxs(q.x,-1.15,-.05,s)+bxs(q.x,.05,1.15,s);return a*bxs(q.y,2.15,3.02,s)+a*bxs(q.y,3.10,3.86,s)+a*bxs(q.y,3.94,4.72,s);}" +
    "float old(vec3 P){float d=ZW-P.z;vec2 q=vec2(P.x-.30*d,.72*d+P.y);return (bxs(q.x,-.40,-.02,.05)+bxs(q.x,.02,.40,.05))*(bxs(q.y,.72,1.25,.06)+bxs(q.y,1.32,1.95,.06));}" +
    /* what stands on the floor takes light away from it */
    "float shd(vec3 P){float x=P.x-xs,z=P.z;float s=.80*bxs(x,-1.0,1.0,.10)*bxs(z,3.62,4.30,.13);s=max(s,.32*bxs(x,-1.25,1.25,.30)*bxs(z,3.3,4.6,.3));vec4 f=abs(vec4(x+1.0,x+.33,x-.32,x-.98));float m=min(min(f.x,f.y),min(f.z,f.w));s=max(s,.85*smoothstep(.10,.02,length(vec2(m,(z-3.62)*1.3))));vec2 bq=vec2(P.x-B-5.85,z);s=max(s,.55*bxs(bq.x,-.52,.55,.09)*bxs(z,4.42,5.0,.10)*step(B,P.x));return s;}" +
    "vec3 room(vec3 C,vec3 D,float n){float tw=(ZW-C.z),tf=D.y<0.?-C.y/D.y:1e5,tc=D.y>0.?(H-C.y)/D.y:1e5,T=min(tw,min(tf,tc));vec3 P=C+D*T,c;float z=T/px;" +
      "if(T==tw){if(n<.5){vec2 q=vec2((P.x+5.)/9.3,1.-P.y/H);float l=log2(max(1.,420.*z));q.x=q.x<0.?-q.x:q.x;c=li(textureLod(ow,q,l).rgb)*1.02;c*=.80+.20*smoothstep(0.,1.2,P.y);}" +
        "else{vec2 q=vec2(fo((P.x-B)/2.3),fo(P.y/2.6));c=li(textureLod(nw,q,log2(max(1.,445.*z))).rgb);float m=dot(c,vec3(.33));c=mix(vec3(m),c,.8)*vec3(1.40,1.32,1.19);if(P.y>H-.07)c=vec3(.86,.83,.78)*(P.y<H-.058?.72:1.);if(P.y<.13)c=vec3(.80,.77,.72)*(.9+.1*smoothstep(.0,.02,P.y))*(P.y>.118?.75:1.);c*=.60+.40*smoothstep(-.1,1.6,P.y)*1.;c*=mix(1.,.80,sun);c+=c*pane(P)*sun*vec3(1.9,1.55,1.12);}}" +
      "else if(T==tc){c=(n<.5?vec3(.66,.52,.31):vec3(.98,.94,.87))*(.72+.28*smoothstep(2.,5.6,P.z));}" +
      "else{vec2 q=vec2(P.x/2.2,P.z/1.12),e=vec2(z/2.2,0.),f=vec2(0.,z*T/C.y/1.12);q.y=q.y+floor(q.x*16.)*.37;c=li(textureGrad(pl,vec2(fo(q.x),fo(q.y)),e,f).rgb);float m=dot(c,vec3(.33));c=n<.5?mix(vec3(m),c,.80)*vec3(.80,.76,.70):mix(vec3(m),c,.60)*vec3(1.72,1.80,1.66);" +
        "float fr=.05+.55*pow(1.-clamp(C.y/length(P-C),0.,1.),3.);vec3 R=n<.5?li(textureLod(ow,vec2((P.x+D.x*(ZW-P.z)+5.)/9.3,1.-(-D.y)*(ZW-P.z)/H),5.).rgb):vec3(.52,.50,.46)*(1.+1.6*sun*pane(vec3(P.x+D.x*(ZW-P.z),-D.y*(ZW-P.z),ZW)));c+=R*fr*.55;c*=.70+.30*smoothstep(0.,.8,ZW-P.z);c+=(n<.5?old(P)*vec3(1.1,.72,.33)*.8:pane(P)*sun*vec3(1.,.72,.42)*.85)*(c*2.2+.05);c*=1.-shd(P);}return c;}" +
    "vec3 street(vec3 C,vec3 D){float tf=D.y<0.?-C.y/D.y:1e5,tw=16.9-C.z,T=min(tf,tw);vec3 P=C+D*T,c;float z=T/px;if(T==tw){vec2 q=vec2((P.x-A+10.)/41.13,1.-P.y/18.18);float l=log2(max(1.,110.*z));c=li(textureLod(st,vec2(fo(q.x),max(q.y,.001)),l).rgb);float sk=smoothstep(.02,.12,c.b-c.r*.94)*smoothstep(1.6,4.,P.y);c=mix(c,mix(vec3(1.0,.62,.36),vec3(.42,.50,.78),smoothstep(2.,14.,P.y))*(.55+.5*dot(c,vec3(.33))),sk*g*.85);c*=1.08;}" +
      "else{float Z=P.z+1.4;Z=Z<3.45?3.45+abs(mod(3.45-Z,1.7)-.85*0.)*.5:Z;float a=1./18.3,b=1./3.35;vec2 q=vec2(P.x/4.4,(1./Z-a)/(b-a)),e=vec2(z/4.4,0.),f=vec2(0.,(1./Z-1./(Z+z*T/C.y))/(b-a));c=li(textureGrad(gr,vec2(fo(q.x),clamp(q.y,0.,1.)),e,f).rgb)*.95;c*=1.-shd(P);c*=1.-.72*bxs(P.x,trx-2.95,trx+2.9,.25)*bxs(P.z,8.9,10.6,.25);}return c;}" +
    "vec3 cutc(vec3 P,float e){return vec3(.80,.77,.72)*(.93+.07*h1(floor(P.xy*90.)))*(1.-.35*smoothstep(.05,.09,abs(e)));}" +
    "vec3 world(vec3 C,vec3 D){float W2=.09;" +
      /* the front edge of a wall, seen from the camera */
      "float tF=ZP-C.z;vec3 Q=C+D*tF;if(Q.y>0.&&Q.y<H+.22){if(abs(Q.x-A)<W2)return cutc(Q,Q.x-A);if(abs(Q.x-B)<W2)return cutc(Q,Q.x-B);}" +
      "float R=C.x<A?0.:C.x>B?2.:1.;float e=D.x>0.?(R<.5?A:B):(R>1.5?B:A);bool to=(R<.5&&D.x>0.)||(R>1.5&&D.x<0.)||R==1.;float t=to&&abs(D.x)>1e-5?(e-C.x)/D.x:1e5;vec3 E=C+D*t;float n=e==A?0.:1.;" +
      "if(R!=1.){float tf=D.y<0.?-C.y/D.y:1e5,tc=D.y>0.?(H-C.y)/D.y:1e5,ti=min(min(tf,tc),ZW-C.z);if(t>=ti)return room(C,D,R*.5);if(E.z>ZP)return (n<.5?vec3(.55,.42,.22):vec3(.50,.48,.44))*(.8+.2*E.y/H);return street(C,D);}" +
      "if(t<1e4&&E.z<ZW&&E.y>0.){if(E.z<ZP){if(E.y<H)return room(C,D,n);if(E.y<H+.22)return vec3(.62,.60,.56);}else if(E.y<H+.22)return vec3(.74,.70,.64)*(n<.5?.95:.8);}return street(C,D);}" +
    "void over(inout vec3 c,vec4 t,vec3 l){vec3 q=li(t.rgb/max(t.a,.004));c=mix(c,q*l,t.a);}" +
    "void main(){vec2 s=(v*2.-1.)*k;vec3 C=p,D=vec3(s.x-ox,s.y+u,1.);vec3 c=world(C,D);" +
      "float out_=smoothstep(A-.3,A+.5,xs)*smoothstep(B+.4,B-.4,xs);" +
      /* the truck on the road */
      "{float T=9.6-C.z;vec3 P=C+D*T;vec2 q=vec2((P.x-trx)/6.3+.5,1.-(P.y+.01)/3.2);bool vis=q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.;float tA=(A-C.x)/D.x,tB=(B-C.x)/D.x;float yA=C.y+D.y*tA,yB=C.y+D.y*tB;if(C.x<A&&(D.x<=0.||P.x<A||(C.z+tA)>ZP))vis=false;if(C.x<A&&yA>H)vis=vis&&true;if(C.x>B&&(P.x>B||(C.z+tB)>ZP))vis=false;if(C.x>=A&&C.x<=B){if(P.x<A&&C.z+tA<ZW)vis=false;if(P.x>B&&C.z+tB<ZW)vis=false;vec3 Q=C+D*(ZP-C.z);if(abs(Q.x-A)<.09||abs(Q.x-B)<.09)vis=false;}else{vec3 Q=C+D*(ZP-C.z);if(abs(Q.x-A)<.09||abs(Q.x-B)<.09)vis=false;float tc=D.y>0.?(H-C.y)/D.y:1e5;if(C.x<A&&tA>tc)vis=false;if(C.x>B&&tB>tc)vis=false;}" +
        "if(vis){float l=log2(max(1.,2048./6.3*T/px));vec4 t=textureLod(tr,vec2(1.-q.x,q.y),l);vec2 m=(q-vec2(.03,.125))/vec2(.452,.565);float im=0.;if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.)im=textureLod(nm,m,log2(max(1.,1024./2.85*T/px))).r;vec3 L=vec3(1.02)*mix(vec3(1.),vec3(1.05,.86,.68),g);t.rgb=mix(t.rgb,vec3(.075,.17,.115)*t.a,im*.95);over(c,t,L);}}" +
      /* the boxes that got there first */
      "{float T=4.55-C.z;vec3 P=C+D*T;vec2 q=vec2((P.x-(B+5.85))/1.12+.5,1.-(P.y+.0)/1.12);if(C.x>B-3.&&P.x>B+.1){if(P.y<0.||P.y>=0.){float a=0.;}if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=textureLod(bx,q,log2(max(1.,900./1.12*T/px)));over(c,t,vec3(1.3,1.2,1.06)*(1.+1.2*sun*pane(P)));}}}" +
      /* the sofa */
      "{float T=3.6-C.z;vec3 P=C+D*T;vec2 q=vec2((P.x-xs)/2.1+.5,1.-(P.y-by)/1.1474);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=textureLod(so,q,log2(max(1.,2048./2.1*T/px))-.3);float ne=smoothstep(B-.6,B+.8,xs),ol=1.-smoothstep(A-.6,A+.6,xs);vec3 L=ol*vec3(1.12,.93,.66)*(.92+.25*q.x*(1.-q.x)*4.)+out_*mix(vec3(1.42,1.40,1.38),vec3(1.50,1.14,.84),g)*(1.12-.35*q.y)+ne*vec3(1.22,1.12,1.0);L*=1.+ne*sun*pane(vec3(P.xy,3.75))*vec3(1.35,1.02,.66);L*=.80+.20*smoothstep(1.,.72,q.y);over(c,t,L);}}" +
      "c*=mix(vec3(1.),vec3(1.10,.93,.76),g*.8);c*=1.-.28*dot(v-.5,v-.5)*2.;c=c/(1.+max(0.,max(c.r,max(c.g,c.b))-.88));c=pow(max(c,0.),vec3(1./2.2));O=vec4(c+(h1(gl_FragCoord.xy)-.5)*.006,1.);}",
    VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.pixelStorei(37441, !!al); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); var x = g.getExtension("EXT_texture_filter_anisotropic"); if (x) g.texParameterf(3553, 34046, 8); }
    var N = ["sofa.webp", "truck.webp", "boxes.webp", "oldwall.webp", "newwall.webp", "street.webp", "ground.webp", "planks.webp"], K = ["so", "tr", "bx", "ow", "nw", "st", "gr", "pl", "nm"];
    /* the name as a sign painter would set it: as big as it fits on the side of the truck, up to three lines */
    function sign() {
      var c = document.createElement("canvas"), x = c.getContext("2d"), t = String(o.name || "").trim(), ws = t.split(/\s+/), best = null, L; c.width = 1024; c.height = 640; x.fillStyle = "#000"; x.fillRect(0, 0, 1024, 640); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
      function f(s) { x.font = "700 " + s + "px " + (o.font || "Georgia, serif"); }
      function tryl(l) { f(100); var m = Math.max.apply(0, l.map(function (q) { return x.measureText(q).width; })), s = Math.min(210, 100 * 930 / m, 400 / l.length / .98); if (!best || s > best.s) best = { s: s, l: l }; }
      if (!t) return c; tryl([t]); for (L = 1; L < ws.length; L++) { tryl([ws.slice(0, L).join(" "), ws.slice(L).join(" ")]); for (var M = L + 1; M < ws.length; M++) tryl([ws.slice(0, L).join(" "), ws.slice(L, M).join(" "), ws.slice(M).join(" ")]); }
      f(best.s); var y0 = 235 - (best.l.length - 1) * best.s * .49 + best.s * .35; best.l.forEach(function (q, i) { x.fillText(q, 512, y0 + i * best.s * .98); }); return c;
    }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 2100 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx = s.k, ky = kx / a; if (s.ky) { ky = s.ky; kx = ky * a; }
      g.uniform3f(U.p, s.x + (s.lead || 0), s.y, s.z); g.uniform2f(U.k, kx, ky); g.uniform1f(U.u, s.u); g.uniform1f(U.ox, s.ox * kx); g.uniform1f(U.trx, s.tr); g.uniform1f(U.g, s.g); g.uniform1f(U.sun, s.s); g.uniform1f(U.by, s.by); g.uniform1f(U.px, o.canvas.height / (2 * ky)); g.uniform1f(U.xs, s.x); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { return pic(o.base + f, 1).catch(function () { return pic(o.base + f); }).then(function (im) { put(i, im, i < 3); }); })).then(function () { return document.fonts && document.fonts.load ? document.fonts.load("700 80px " + (o.font || "serif")).catch(function () { }) : 0; }).then(function () { put(8, sign()); K.forEach(function (k, i) { g.uniform1i(U[k], i); }); }); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  /* the film as one line of time */
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  /* the ride: it starts softly, keeps one speed through the street and lands softly */
  function ride(t) { var a = 3.2, b = 13, r = 2.6, X = 26.5, T = b - a - r, x = t - a; if (x <= 0) return 0; if (t >= b) return X; var V = X / T, q = function (y) { y = y / r; return r * (y * y * y - y * y * y * y / 2); }; return x < r ? V * q(x) : x > b - a - r ? X - V * q(b - a - x) : V * (x - r / 2); }
  function at(t, wd) {
    var x = ride(t), v = (ride(t + .05) - ride(t - .05)) * 10, bump = 0;[4.3, 22.3].forEach(function (e) { var d = (x - e); if (d > 0 && d < 3) bump += .014 * Math.exp(-d * 2.2) * Math.abs(Math.sin(d * 7)); });
    return { x: x, lead: key(t, [[3.2, 0], [5.6, .28], [10.8, .28], [13, 0]]), z: key(t, wd ? [[0, 1.0], [.6, .95], [3.8, 0], [12, 0], [15, .35]] : [[0, .95], [.6, .9], [3.8, -.15], [12, -.15], [15, .15]]), y: key(t, [[0, .92], [3.8, 1.05], [12, 1.05], [15, 1.0]]), k: wd ? .72 : .345, ox: wd ? .22 : 0, u: wd ? key(t, [[0, -.09], [3.8, .05]]) : key(t, [[0, -.20], [3.8, -.10]]),
      tr: 7.2 + key(t, [[4, 0], [12.5, 13]]) + (t - 6) * .25, g: key(t, [[7.5, 0], [12, .8], [14, .30]]), s: key(t, [[10.5, .15], [14, 1]]), by: bump };
  }
  W.SebaMove = { create: create, at: at, end: 15 };
})(window);
