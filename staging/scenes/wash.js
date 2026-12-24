/* scenes/wash.js: one real red car. It starts under a coat of road dust, a finger writes in it, foam comes down over it, water takes everything away and the car is the photo as it is.
   scenes/wash/{p,w}/car.webp = the untouched photo, map.webp = the car (red), its shape without shine (green), its dark parts (blue). Made by Seba-brain animator/scenes/wash/maps.py */
(function (W) {
  "use strict";
  var FS = "precision highp float;varying vec2 v;uniform sampler2D ph,mp,tx;uniform vec4 bx,wr;uniform float w,f,r,t,gl,ar;uniform vec2 px;" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+1.),q.x),q.y);}" +
    "float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.62,1.18,-1.18,1.62)*p+7.3;a*=.5;}return s;}vec3 L(vec3 c){return pow(c,vec3(2.2));}" +
    "vec2 cell(vec2 p){vec2 i=floor(p),q=fract(p);float a=9.,b=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),k=i+g;float d=length(g+vec2(h(k),h(k+31.7))*.8+.1-q);if(d<a){a=d;b=h(k+77.);}}return vec2(a,b);}" +
    /* snow foam is a milky skin, not a cloud: it slides, tears open in long holes and runs down in fingers */
    "float skin(vec2 q,float fr){vec2 s=vec2(q.x,q.y-t*.012);vec2 wp=vec2(fb(s*6.),fb(s*6.+9.))-.5;float a=fb(s*vec2(11.,4.6)+wp*2.2),b=fb(s*vec2(34.,17.)+wp*3.);float age=smoothstep(.25,1.1,fr);float hole=a*.78+b*.22;float body=smoothstep(.0,.05,fr);return body*(hole-(.20+.135*age))*9.;}" +
    "float front(vec2 q,vec4 m){float a=n(vec2(q.x*9.,2.)),b=n(vec2(q.x*27.+1.5*sin(q.y*9.),5.)),c=n(vec2(q.x*64.+sin(q.y*23.),8.));return f*1.95-.30-q.y+(a*a*.30+pow(b,3.)*.24+pow(c,4.)*.14)*smoothstep(.0,.3,f);}" +
    "void main(){vec2 u=bx.xy+v*bx.zw,q=vec2(u.x*ar,u.y);vec4 m=texture2D(mp,u);float car=smoothstep(.25,.8,m.r);vec3 p=L(texture2D(ph,u).rgb);" +
    /* road dust: a dull skin that follows the shape of the car, thicker below, with dried drops and runs */
    "float d1=fb(q*4.5),d2=fb(q*24.+9.),run=n(vec2(q.x*52.,q.y*2.6))*n(vec2(q.x*21.,q.y*1.3+4.));vec2 c=cell(q*vec2(60.,44.)),c2=cell(q*vec2(150.,120.)+5.);float spl=smoothstep(.20*c.y,.20*c.y-.07,c.x)*step(.55,c.y)+.7*smoothstep(.24*c2.y,.24*c2.y-.09,c2.x)*step(.62,c2.y);spl*=smoothstep(.28,.85,u.y+.35*(d1-.5));" +
    "float dirt=clamp(.70+.34*(d1-.4)+.34*(u.y-.35)+.16*(d2-.5)-.34*run,0.,.97);dirt=max(dirt,spl*.98);" +
    /* what the finger wrote */
    "vec2 wu=(u-wr.xy)/wr.zw;float ink=0.,rim=0.;if(wu.x>0.&&wu.x<1.&&wu.y>0.&&wu.y<1.){vec4 k=texture2D(tx,wu);float on=smoothstep(0.,.03,w*1.06-k.b);ink=k.r*on;rim=k.g*on*(1.-k.r);}" +
    "float smear=.10*n(vec2(q.x*70.,q.y*70.));dirt=mix(dirt,.10+smear,ink*.94);dirt=clamp(dirt+rim*.10,0.,1.)*car;" +
    "vec3 tan0=mix(vec3(.36,.285,.205),vec3(.50,.42,.325),d1*.8+d2*.25);vec3 dull=tan0*(.16+1.05*pow(m.g,1.7))*(1.+rim*.35)*(.80+.4*d2)*(1.-spl*.42);vec3 o=mix(p,dull+p*.05,dirt);o=mix(o,o*vec3(.86,.84,.80),(1.-car)*.35*(1.-r));" +
    /* water takes it all away, from the left to the right, a little slanted */
    "float wv=(n(vec2(q.y*7.,t*.7))-.5)*.10+(n(vec2(q.y*23.,t*1.3))-.5)*.035;float sweep=r*2.05-.28-(u.x+.34*u.y)+wv;float gone=smoothstep(0.,.05,sweep);" +
    "float fr=front(q,m);if(fr>-.03&&gone<1.){float e=.0022,S0=skin(q,fr),hx=skin(q+vec2(e,0),front(q+vec2(e,0),m))-skin(q-vec2(e,0),front(q-vec2(e,0),m)),hy=skin(q+vec2(0,e),front(q+vec2(0,e),m))-skin(q-vec2(0,e),front(q-vec2(0,e),m));" +
    "float al=smoothstep(.0,.16,S0)*car,lip=al*(1.-smoothstep(.15,1.1,S0)),fat=smoothstep(.3,2.6,S0);vec2 pt=cell(q*vec2(130.)),p2=cell(q*vec2(300.)+3.);float pit=smoothstep(.17,.08,pt.x)*step(.72,pt.y)+.5*smoothstep(.26,.12,p2.x)*step(.55,p2.y);" +
    "float li=.60*pow(m.g,.85)+.42+.16*(fb(q*7.+2.)-.5)-clamp(hy*.10,-.16,.16)-clamp(hx*.05,-.10,.10);vec3 foam=vec3(.93,.965,1.)*li*(.93+.10*fb(q*60.));foam=mix(foam,foam*vec3(.80,.84,.90),pit*.55);foam+=.10*lip*smoothstep(0.,1.,-hy);" +
    "float sh=smoothstep(-.35,.0,S0)*(1.-al)*car*smoothstep(.0,.05,fr);o=mix(o,o*.62,sh*.7*(1.-gone));vec3 wetc=mix(o,p*.82+vec3(.015),.72*smoothstep(.03,.22,fr)*car);o=mix(o,wetc,1.-al);o=mix(o,mix(p*.4+foam*.62,foam,.35+.65*fat),al*(1.-gone));}" +
    "if(gone>0.){float wet=1.-smoothstep(.05,1.0,sweep);vec2 rf=vec2(n(q*vec2(30.,9.)+vec2(-t*3.,0.))-.5,n(q*vec2(26.,12.)+vec2(-t*2.6,3.))-.5)*.016*wet*car;vec3 k=L(texture2D(ph,u+rf).rgb);float sh=pow(n(q*vec2(44.,15.)+vec2(-t*4.,1.)),6.)*wet*car;k+=sh*vec3(.8,.9,1.)*.9;o=mix(o,k,gone);}" +
    "float edge=(1.-smoothstep(.0,.085,abs(sweep-.02)))*step(.001,r)*step(r,.999);float sp=fb(q*vec2(17.,34.)+vec2(-t*7.,t));o=mix(o,vec3(.86,.93,1.),edge*smoothstep(.40,.72,sp)*(.35+.6*car));" +
    /* the last light that runs over clean paint */
    "float g0=u.x+.45*u.y-gl*2.1+.35;float gg=exp(-g0*g0*70.)*car*step(.001,gl);o+=gg*(.22+.9*max(p.r,max(p.g,p.b)))*vec3(1.,.95,.9)*.55;" +
    "o=pow(clamp(o,0.,1.),vec3(.4545));float vg=length(v-.5);o*=1.-.30*vg*vg;o+=(h(v*px+fract(t))-.5)*.022;gl_FragColor=vec4(o,1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl", { alpha: false, antialias: false }); if (!g) return null; var P = g.createProgram();
    [["attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); var al = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(al); g.vertexAttribPointer(al, 2, 5126, false, 0, 0);
    var u = {}; ["bx", "wr", "w", "f", "r", "t", "gl", "ar", "px", "ph", "mp", "tx"].forEach(function (n) { u[n] = g.getUniformLocation(P, n); }); var ar = 1, ph = true, w = 1, h = 1, wt;
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, t) { g.activeTexture(33984 + i); g.bindTexture(3553, t || g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.texParameteri(3553, 10241, 9729); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }
    function tex(i, n) { var s = o.base + (ph ? "p/" : "w/") + n; return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { put(i, im); if (!i) ar = im.width / im.height; }); }
    /* the finger: red = where it went, green = the little heap beside it, blue = when it got there */
    function write(s) {
      var c = document.createElement("canvas"), x = c.getContext("2d"), wd = String(s).split(" "), n = wd.length, S = 300; c.width = 1024; c.height = 640; if (n > 2) { wd = [wd.slice(0, 2).join(" "), wd.slice(2).join(" ")]; n = 2; }
      x.fillStyle = "#000"; x.fillRect(0, 0, 1024, 640); x.lineJoin = x.lineCap = "round"; x.textAlign = "center"; x.textBaseline = "middle"; function F() { x.font = "400 " + S + "px '" + o.hand + "'"; } F(); while (S > 60 && Math.max.apply(0, wd.map(function (a) { return x.measureText(a).width; })) > 930) { S -= 8; F(); }
      S = Math.min(S, 560 / n / .92); F(); var each = function (fn) { wd.forEach(function (a, i) { x.save(); x.translate(512, 320 + (i - (n - 1) / 2) * S * .9); x.rotate(-.035 + i * .02); fn(a); x.restore(); }); };
      x.globalCompositeOperation = "lighter"; x.filter = "blur(7px)"; each(function (a) { x.strokeStyle = "#0f0"; x.lineWidth = 30; x.strokeText(a, 0, 0); }); x.filter = "blur(1.6px)"; each(function (a) { x.fillStyle = x.strokeStyle = "#f00"; x.lineWidth = 9; x.strokeText(a, 0, 0); x.fillText(a, 0, 0); }); x.filter = "none";
      for (var i = 0; i < n; i++) { var y0 = i * 640 / n, gr = x.createLinearGradient(40, 0, 984, 0); gr.addColorStop(0, "rgb(0,0," + Math.round(255 * i / n) + ")"); gr.addColorStop(1, "rgb(0,0," + Math.round(255 * (i + 1) / n) + ")"); x.fillStyle = gr; x.fillRect(0, y0, 1024, 640 / n); }
      if (!wt) wt = g.createTexture(); put(2, c, wt);
    }
    var low = 1; function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1350 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    /* s = {w: writing, f: foam, r: rinse, gl: light, t: clock, z: zoom} each 0..1 */
    function draw(s) { var a = w / h, bw = 1, bh = 1, fx = ph ? .42 : .3, fy = ph ? .6 : .5; if (a < ar) bw = a / ar; else bh = ar / a; bw /= s.z; bh /= s.z; g.uniform4f(u.bx, (1 - bw) * fx, (1 - bh) * fy, bw, bh); if (ph) g.uniform4f(u.wr, .165, .455, .47, .47 * ar * .625); else g.uniform4f(u.wr, .405, .50, .29, .29 * ar * .625); g.uniform1f(u.w, s.w); g.uniform1f(u.f, s.f); g.uniform1f(u.r, s.r); g.uniform1f(u.gl, s.gl); g.uniform1f(u.t, s.t); g.uniform1f(u.ar, ar); g.uniform2f(u.px, o.canvas.width, o.canvas.height); g.drawArrays(5, 0, 4); }
    return { start: function () { ph = innerWidth / innerHeight < .9; size(); g.uniform1i(u.ph, 0); g.uniform1i(u.mp, 1); g.uniform1i(u.tx, 2); return Promise.all([tex(0, "car.webp"), tex(1, "map.webp"), document.fonts && o.hand ? document.fonts.load("400 90px '" + o.hand + "'").catch(function () {}) : 0]); }, draw: draw, size: size, write: write };
  }
  W.SebaWash = { create: create };
})(window);
