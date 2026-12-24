/* scenes/pool.js: a real backyard pool in a real photo under a real green skin from another photo. One ring opens it from the middle, the skin is pushed to the edges and goes, and the water stays alive.
   SebaPool.create({canvas, base}).start() then draw({o: ring 0..1, t: seconds, z: zoom}) */
(function (W) {
  "use strict";
  var FS = "precision highp float;varying vec2 v;uniform sampler2D ph,mp,sk;uniform vec4 bx,ax;uniform float o,t;uniform vec2 px;" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
    "float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}" +
    /* the water seen from where the photo was taken: far is small */
    "vec2 wd(vec2 q){float d=1.5/(q.y+.46);return vec2((q.x-.52)*d*1.05,-d*1.25);}" +
    "vec2 full(vec2 u){return ax.xy+u*ax.zw;}" +
    "void main(){vec2 u=bx.xy+v*bx.zw,q=full(u);vec3 m=texture2D(mp,u).rgb;float wa=m.r;vec3 p=texture2D(ph,u).rgb;float gy=1.-smoothstep(.45,.9,o);if(m.b>.03){float lu=dot(p,vec3(.3,.55,.15));p=mix(p,vec3(lu)*vec3(1.02,1.03,.86),gy*smoothstep(.0,.07,p.b-p.r)*(1.-wa*.0));}" +
    "if(wa<.004){gl_FragColor=vec4(p,1.);return;}" +
    "vec2 c=wd(vec2(.40,.50)),g=wd(q),dv=g-c;float r=length(dv);vec2 dir=dv/max(r,.001);" +
    "float R=o*o*.55*2.3+o*.45*2.3-.12;float rag=(fb(g*1.9+3.)-.5)*.34+(fb(g*9.)-.5)*.16;float d=r-R+rag*smoothstep(0.,.25,o);" +
    /* waves run behind the edge and a little ahead of it */
    "float on=smoothstep(.0,.05,o)*(1.-smoothstep(.80,1.,o));float env=exp(-abs(r-R)*5.5)*on;float ph0=(r-R)*46.;float slope=cos(ph0)*env;" +
    "vec2 live=vec2(n(g*vec2(9.,7.)+vec2(t*.55,t*.3))-.5,n(g*vec2(8.,9.)-vec2(t*.4,t*.5)+4.)-.5);float far=1./(1.+max(0.,-g.y-.9)*1.2);" +
    /* clear water: the photo, breathing */
    "vec2 sh=vec2(live.x*.0065,live.y*.0042)*far+vec2(dir.x,-dir.y*.5)*slope*.010;float edge=smoothstep(.0,.6,1.-m.b);vec2 uu=u+sh*edge*wa/ax.zw;vec3 cl=texture2D(ph,uu).rgb;float mw=texture2D(mp,uu).r;cl=mix(p,cl,smoothstep(.6,1.,mw));" +
    "float gl=pow(max(0.,n(g*vec2(38.,30.)+vec2(t*1.3,-t))*n(g*vec2(31.,41.)-vec2(t,t*1.1))),5.);cl+=vec3(1.,.98,.92)*gl*1.6*far;cl+=slope*.13*vec3(.8,.95,1.);" +
    /* dead water: thick green you cannot see through */
    "float L=m.g;vec3 mur=mix(vec3(.085,.125,.045),vec3(.27,.33,.12),smoothstep(.18,.72,L+.22*(fb(g*3.)-.5)));mur+=slope*.10*vec3(.7,.8,.5);" +
    "float clearing=smoothstep(-.06,-.62,d);float mk=1.-clearing;vec3 wat=mix(cl,mix(cl*vec3(.62,.86,.48),mur,smoothstep(.15,.95,mk)),mk);" +
    /* the skin: a real one. The ring pushes it outwards and it piles up at the edge */
    "float push=.26*exp(-max(d,0.)*4.5)*smoothstep(0.,.2,o);vec2 g2=g-dir*push;vec2 dr=vec2(t*.004,0.)+live*.006;float D=-g2.y/1.25;vec2 q2=vec2(g2.x/(D*1.05)+.52,1.5/D-.46);vec2 su=(q2-vec2(.02,.12))*vec2(.92,.98)+dr+slope*dir*.004;vec3 s=texture2D(sk,vec2(su.x,su.y)).rgb;" +
    "float gn=smoothstep(.10,.30,s.g)*smoothstep(-.02,.10,s.g-s.b);float holes=smoothstep(.62,.80,fb(g*2.6+11.)+.05);float al=max(gn*(1.-holes*.9),0.);float lf=smoothstep(.42,.6,s.r)*gn;" +
    "float bit=n(g*34.)*.5+n(g*70.+5.)*.3+n(g*15.)*.35-.57+(n(g*150.)-.5)*.22+(.42-s.g)*.18;al*=smoothstep(-.012,.02,d+bit*.42*smoothstep(0.,.12,o));al*=1.-smoothstep(.86,1.,o);float pile=exp(-max(d,0.)*9.)*smoothstep(.04,.2,o);" +
    "vec3 sc=mix(vec3(dot(s,vec3(.33))),s,.80)*vec3(.80,.74,.62)*(.42+.95*L)*(1.+.28*pile);sc=mix(sc,s*(.55+.7*L),lf);float shd=smoothstep(.0,-.05,d)*smoothstep(-.12,-.05,d);wat*=1.-.30*shd*on;" +
    "vec3 w=mix(wat,sc+slope*.05,al);w*=mix(1.,.55,smoothstep(.4,1.,m.b)*al);" +
    "gl_FragColor=vec4(mix(p,w,wa),1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl"); var P = g.createProgram();
    [["attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); var a = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, 5126, false, 0, 0);
    var u = {}; ["bx", "ax", "o", "t", "px", "ph", "mp", "sk"].forEach(function (n) { u[n] = g.getUniformLocation(P, n); }); var ar = 1, ph = true, w = 1, h = 1, low = 1;
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function tex(i, s, mip) { return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.texParameteri(3553, 10241, 9729); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); if (!i) ar = im.width / im.height; }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1500 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) { var a = w / h, bw = 1, bh = 1, fx = ph ? .30 : .5, fy = ph ? .5 : .45; if (a < ar) bw = a / ar; else bh = ar / a; bw /= s.z; bh /= s.z; g.uniform4f(u.bx, (1 - bw) * fx, (1 - bh) * fy, bw, bh); if (ph) g.uniform4f(u.ax, .04, 0, .52667, 1); else g.uniform4f(u.ax, 0, .02667, 1, .85333); g.uniform1f(u.o, s.o); g.uniform1f(u.t, s.t); g.drawArrays(5, 0, 4); }
    return { start: function () { ph = innerWidth / innerHeight < .9; size(); g.uniform1i(u.ph, 0); g.uniform1i(u.mp, 1); g.uniform1i(u.sk, 2); var b = o.base + (ph ? "p/" : "w/"); return Promise.all([tex(0, b + "room.webp"), tex(1, b + "map.webp"), tex(2, o.base + "skin.webp")]); }, draw: draw, size: size };
  }
  W.SebaPool = { create: create };
})(window);
