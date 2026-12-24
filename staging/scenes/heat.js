/* scenes/heat.js: a real living room seen through a heat camera. It burns orange; the unit on the wall comes on, cold air falls out of it, runs over the floor and fills the room, and the camera lets go of the colours: the same photo as it is.
   scenes/heat/{p,w}/room.webp = the untouched photo, cold.webp = when the cold gets there, map.webp = own warmth (green) and edges (blue). Made by Seba-brain animator/scenes/heat/maps.py */
(function (W) {
  "use strict";
  var FS = "precision highp float;varying vec2 v;uniform sampler2D ph,mp,cd;uniform vec4 bx;uniform float c,r,t,z;uniform vec2 px;" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}" +
    "float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.1;a*=.5;}return s;}" +
    "vec3 pal(float x){x=clamp(x,0.,1.);vec3 a=vec3(.012,.02,.11),b=vec3(.03,.16,.62),d=vec3(.34,.08,.60),e=vec3(.84,.11,.27),f=vec3(1.,.42,.02),g=vec3(1.,.80,.12),w=vec3(1.,.97,.80);" +
    "return x<.18?mix(a,b,x/.18):x<.36?mix(b,d,(x-.18)/.18):x<.54?mix(d,e,(x-.36)/.18):x<.72?mix(e,f,(x-.54)/.18):x<.88?mix(f,g,(x-.72)/.16):mix(g,w,(x-.88)/.12);}" +
    "void main(){vec2 u=bx.xy+v*bx.zw;float hot=1.-smoothstep(0.,.2,c*1.3-texture2D(cd,u).r);" +
    "u+=hot*vec2(n(vec2(u.x*26.,u.y*15.+t*1.6))-.5,n(vec2(u.x*22.+9.,u.y*17.+t*1.9))-.5)*.0052;vec4 m=texture2D(mp,u);float A=texture2D(cd,u).r;vec2 q=vec2(u.x*px.x/px.y,u.y);" +
    /* the cold: long wisps that fall and run, always moving */
    "float w1=fb(q*vec2(7.,3.2)+vec2(t*.10,-t*.42)),w2=fb(q*vec2(16.,7.)+vec2(w1*2.2-t*.18,-t*.75));float fr=c*1.42-A-.22*(1.-smoothstep(0.,.14,c))-(w1-.47)*.34-(w2-.47)*.13;float k=smoothstep(-.02,.17,fr);float tail=smoothstep(-.16,.02,fr)*(1.-k);" +
    "float warm=.50+(m.g-.42)*1.05+(fb(q*4.+t*.07)-.47)*.13;float cold=.055+max(0.,m.g-.36)*.46+(w2-.47)*.17*(1.-smoothstep(.5,1.1,c));" +
    "float T=mix(warm,cold,k)-tail*.16*w2;vec3 th=pal(T+(m.b-.5)*.24);th*=1.+(m.b-.5)*.55;" +
    "float cl=smoothstep(-.03,.20,r*1.5-A-(w1-.47)*.36-(w2-.47)*.10);vec3 p=texture2D(ph,u).rgb;vec3 mist=mix(p,vec3(.80,.90,.97),.30*(1.-smoothstep(.6,1.25,r))*w2);" +
    "vec3 o=mix(th,mist,cl);o+=(h(v*px+fract(t))-.5)*.05*(1.-cl);float vg=length(v-.5);o*=1.-.34*vg*vg*(1.-.6*cl);gl_FragColor=vec4(o,1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl", { alpha: false, antialias: false }); if (!g) return null;
    var P = g.createProgram(); [["attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, "a"); var al = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(al); g.vertexAttribPointer(al, 2, 5126, false, 0, 0);
    var U = function (n) { return g.getUniformLocation(P, n); }, u = { bx: U("bx"), c: U("c"), r: U("r"), t: U("t"), px: U("px") }, ar = 1, ph = true, w = 1, h = 1;
    function pic(src, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = src; }); }
    function put(i, im) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.texParameteri(3553, 10241, 9729); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); if (!i) ar = im.width / im.height; }
    function tex(i, n) { var u = o.base + (ph ? "p/" : "w/") + n; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im); }); }
    function size() { var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = Math.min(1, 1500 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    /* fx, fy = the point the picture keeps when it has to be cropped, zm = how close the camera is */
    function draw(c, r, t, zm, fx, fy) { var s = w / h, bw = 1, bh = 1; if (s < ar) bw = s / ar; else bh = ar / s; bw /= zm; bh /= zm; g.uniform4f(u.bx, (1 - bw) * fx, (1 - bh) * fy, bw, bh); g.uniform1f(u.c, c); g.uniform1f(u.r, r); g.uniform1f(u.t, t); g.uniform2f(u.px, o.canvas.width, o.canvas.height); g.drawArrays(5, 0, 4); }
    return { start: function () { ph = innerWidth / innerHeight < .9; size(); g.uniform1i(U("ph"), 0); g.uniform1i(U("mp"), 1); g.uniform1i(U("cd"), 2); return Promise.all([tex(0, "room.webp"), tex(1, "map.webp"), tex(2, "cold.webp")]); }, draw: draw, size: size };
  }
  W.SebaHeat = { create: create };
})(window);
