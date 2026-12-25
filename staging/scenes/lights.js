/* scenes/lights.js: one real house in one real photo, with the power out. A flashlight looks for the panel, then the lamps come on room by room until the photo is what it was.
   SebaLights.create({canvas, base}).start() then draw({a: [8 lamps 0..1], f: lightning 0..1, h: [x, y, size] flashlight, c: camera x 0..1, z: zoom, t: seconds}) */
(function (W) {
  "use strict";
  var FS = "precision highp float;varying vec2 v;uniform sampler2D lt,dk,m1,m2,m3;uniform vec4 bx;uniform float a[8],f,t;uniform vec3 fl;" +
    "vec3 li(vec3 c){return pow(c,vec3(2.2));}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}" +
    "void main(){vec2 u=bx.xy+v*bx.zw;vec3 z1=texture2D(m1,u).rgb,z2=texture2D(m2,u).rgb,z3=texture2D(m3,u).rgb;float sky=z3.b;" +
    /* the clouds move a little; near the roof they stand still, so the house keeps its edge */
    "vec2 w=sky>.98?vec2(n(u*vec2(3.,5.)+vec2(t*.05,0.))-.5,n(u*vec2(4.,6.)-vec2(t*.04,3.))-.5)*.016*smoothstep(.225,.10,u.y):vec2(0.);vec3 L=li(texture2D(lt,u+w).rgb),D=li(texture2D(dk,u+w).rgb);" +
    "float pg=max(0.,1.-z1.r-z1.g-z1.b-z2.r-z2.g-z2.b-z3.r);" +
    /* the garden lights run from right to left, one after the other */
    "float st=z3.r*smoothstep(1.-u.x-.02,1.-u.x+.03,a[7]*1.08);float pw=(a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6])/7.;" +
    "float s=z1.r*a[0]+z1.g*a[1]+z1.b*a[2]+z2.r*a[3]+z2.g*a[4]+z2.b*a[5]+pg*a[6]+st;" +
    /* on the sky and far out on the lawn there is no lamp: they only follow the evening */
    "float open=max(sky,smoothstep(.70,.80,u.y));s=mix(s,mix(s,pw,.75),open);" +
    "vec3 c=mix(D,L,s);" +
    /* lightning: the cloud lights up around one place, the house gets it from above */
    "float bolt=exp(-pow(length((u-vec2(.62,.06))*vec2(1.5,1.))*2.3,2.));vec3 fc=vec3(.72,.82,1.);float gy=dot(L,vec3(.33));c+=f*(sky*((vec3(gy)*.7+L*.3)*(.8+2.6*bolt)*fc)+(1.-sky)*D*5.*fc*smoothstep(.95,.35,u.y));c=mix(c,c/(1.+max(0.,max(c.r,max(c.g,c.b))-.7)),step(.001,f));" +
    /* a flashlight behind the glass */
    "float d=length((u-fl.xy)*vec2(1.5,1.));float sp=smoothstep(fl.z,fl.z*.25,d)*.8+exp(-d*d/(fl.z*fl.z*5.))*.16;sp*=step(.001,fl.z)*z3.g*(1.-s);c+=(L*vec3(.80,.95,1.10)+.004)*sp*.8;c+=z3.g*(1.-s)*vec3(1.,.97,.9)*exp(-d*d/(fl.z*fl.z*.03+1e-6))*.7*step(.001,fl.z);" +
    "c=pow(max(c,0.),vec3(1./2.2));c+=(h(gl_FragCoord.xy+fract(t)*7.)-.5)*.008;gl_FragColor=vec4(c,1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl"); var P = g.createProgram();
    [["attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); var at = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, 5126, false, 0, 0);
    var u = {}; ["bx", "a[0]", "f", "t", "fl", "lt", "dk", "m1", "m2", "m3"].forEach(function (n) { u[n] = g.getUniformLocation(P, n); }); var ar = 1.5, w = 1, h = 1, low = 1;
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function tex(i, s) { return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.pixelStorei(37441, 0); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.texParameteri(3553, 10241, 9729); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1700 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) { var a = w / h, bw = 1, bh = 1; if (a < ar) bw = a / ar; else bh = ar / a; bw /= s.z; bh /= s.z; var x = Math.min(1 - bw, Math.max(0, s.c - bw / 2)); g.uniform4f(u.bx, x, (1 - bh) * (a < 1 ? .55 : .62), bw, bh); g.uniform1fv(u["a[0]"], s.a); g.uniform1f(u.f, s.f); g.uniform1f(u.t, s.t); g.uniform3f(u.fl, s.h[0], s.h[1], s.h[2]); g.drawArrays(5, 0, 4); }
    return { start: function () { size(); ["lt", "dk", "m1", "m2", "m3"].forEach(function (n, i) { g.uniform1i(u[n], i); }); return Promise.all(["lit.webp", "dark.webp", "z1.png", "z2.png", "z3.png"].map(function (n, i) { return tex(i, o.base + n); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  W.SebaLights = { create: create };
})(window);
