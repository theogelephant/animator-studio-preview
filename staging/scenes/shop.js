/* A real mug with the visitor's own name on it (Claude, Dec 24, 2026). 25 turns of a black mug, rendered in advance in free Blender with its print area white (shop/w??.webp),
   and the same turns with nothing printed (shop/b??.webp): the difference is exactly how much light the print gets, so any name or photo
   laid on it is lit, shaded and hidden like real ink. The print is wrapped by math on the cup, so it stays sharp at any angle. */
(function () {
  var N = 25, A0 = -27.5, ST = 2.5, D = Math.PI / 180;
  var FS = "precision highp float;varying vec2 p;uniform sampler2D w0,w1,b0,b1,art;uniform float k,ang,pw;vec3 l(vec3 c){return pow(c,vec3(2.2));}" +
    "void main(){vec2 uv=vec2(p.x*.5+.5,.5-p.y*.5);vec4 A=texture2D(w0,uv),B=texture2D(w1,uv);vec4 W=mix(A,B,k),V=mix(texture2D(b0,uv),texture2D(b1,uv),k);vec3 w=l(W.rgb),b=l(V.rgb);float Z=V.a;" +
    "vec3 ink=vec3(0.);vec3 C=vec3(0.,-44.,15.5),f=normalize(vec3(.55,0.,4.45)-C),r=normalize(cross(f,vec3(0.,0.,1.))),u=cross(r,f);vec3 d=normalize(f+(r*p.x+u*p.y)*.163764);" +
    "float a=dot(d.xy,d.xy),h=dot(C.xy,d.xy),c=dot(C.xy,C.xy)-16.81,q=h*h-a*c;vec3 col=b;if(q>0.){vec3 P=C+d*((-h-sqrt(q))/a);float g=atan(P.x,-P.y)-ang;vec2 t=vec2(g*4.1/8.8+.5,(P.z-.95)/8.);" +
    "if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){vec4 k4=texture2D(art,vec2(t.x,1.-t.y));if(k4.a>0.)ink=l(k4.rgb/k4.a)*k4.a;col=b+(w-b)*ink;}}" +
    "float e=smoothstep(1.,.72,abs(p.x))*smoothstep(-.92,-.62,p.y);float al=Z*mix(e,1.,step(.985,Z));gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2))*al,al);}";
  window.SebaMug = function (box, cfg, calm) {
    var cv = box.querySelector("canvas"), gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
    try { gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); } catch (e) { console.warn("mug: " + e.message); return null; }
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(pr, n); }, uk = U("k"), ua = U("ang"), tx = ["w0", "w1", "b0", "b1", "art"].map(function (n, i) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); }); gl.uniform1i(U(n), i); return -1; });
    var up = function (i, im, pre) { gl.activeTexture(gl.TEXTURE0 + i); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); };
    var F = { w: [], b: [] }, ok = 0, ready = false, seen = false, busy = false;
    function load() { if (busy) return; busy = true; var q = []; for (var i = 0; i < N; i++) q.push(i); q.sort(function (a, b) { return Math.abs(a - 11) - Math.abs(b - 11); }); var next = function () { if (!q.length) return; var i = q.shift(), n = 0; ["w", "b"].forEach(function (c) { var im = new Image(); if (/^https?:/.test(cfg.base)) im.crossOrigin = "anonymous"; im.onload = function () { F[c][i] = im; if (++n === 2) { ok++; next(); } }; im.onerror = function () { q = []; }; im.src = cfg.base + "shop/" + c + ("0" + i).slice(-2) + ".webp"; }); }; for (var j = 0; j < 6; j++) next(); }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) load(); }, { rootMargin: "300px" }).observe(box); else { seen = true; load(); }
    var ac = document.createElement("canvas"); ac.width = 1024; ac.height = 932; var g = ac.getContext("2d"), M = { name: cfg.names[0], pic: null, user: 0 }, wr = 1, dirty = 1, turn = 0, drag = null, pull = 0, ni = 0, nt = 0;
    function paw(x, y, s, c) { g.fillStyle = c; [[0, 6, 6.6, 5.4, 0], [-8.2, -2.6, 2.7, 3.7, -.45], [-3, -7.6, 2.8, 3.9, -.12], [3, -7.6, 2.8, 3.9, .12], [8.2, -2.6, 2.7, 3.7, .45]].forEach(function (e) { g.beginPath(); g.ellipse(x + e[0] * s, y + e[1] * s, e[2] * s, e[3] * s, e[4], 0, 7); g.fill(); }); }
    function text(s, y, max, size) { g.font = size + 'px "' + cfg.script + '"'; var w = g.measureText(s).width; if (w > max) { size *= max / w; g.font = size + 'px "' + cfg.script + '"'; w = max; } g.save(); if (wr < 1) { g.beginPath(); g.rect(0, 0, 512 - w / 2 - 40 + (w + 80) * wr, 932); g.clip(); } g.fillStyle = cfg.art; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 512, y); g.restore(); }
    M.art = function (keep) { if (keep) wr = 1; g.clearRect(0, 0, 1024, 932); var n = (M.name || "").trim(), z = cfg.ss;
      if (M.pic) { var S = n ? 590 : 760, x = 512 - S / 2, y = n ? 40 : 86, i = M.pic, m = Math.min(i.naturalWidth, i.naturalHeight); g.save(); g.beginPath(); g.moveTo(x + S / 2, y); g.arc(x + S / 2, y + S / 2, S / 2, 0, 7); g.clip(); g.drawImage(i, (i.naturalWidth - m) / 2, (i.naturalHeight - m) * .35, m, m, x, y, S, S); g.restore(); if (n) text(n, 775, 740, 215 * z); }
      else { text(n, 420, 740, 350 * z); if (n) paw(512, 735, 7.2, cfg.art); } dirty = 1; };
    M.tick = function (s, dt) { if (!seen || ok < N && !(F.w[10] && F.w[11] && F.w[12] && F.b[10] && F.b[11] && F.b[12])) return;
      if (!ready) { ready = true; M.art(); nt = s; box.classList.add("on"); }
      if (!M.user && !M.pic && !calm) { if (s - nt > 4.4) { nt = s; ni = (ni + 1) % cfg.names.length; M.name = cfg.names[ni]; wr = 0; } if (wr < 1) { wr = Math.min(1, wr + dt / .95); M.art(); } }
      if (!drag) pull *= Math.pow(.25, dt); var want = calm ? 0 : Math.sin(s * .62) * (M.user ? 11 : 20) - 1; turn += (want + pull - turn) * Math.min(1, dt * 7); turn = Math.max(A0 + 1, Math.min(A0 + ST * (N - 1) - 1, turn));
      var f = (turn - A0) / ST, i = Math.floor(f), a = i, b = i + 1; if (!(F.w[a] && F.w[b] && F.b[a] && F.b[b])) { a = b = i = 11; f = 11; turn = 0; }
      [[0, F.w, a], [1, F.w, b], [2, F.b, a], [3, F.b, b]].forEach(function (x) { if (tx[x[0]] !== x[2]) { up(x[0], x[1][x[2]]); tx[x[0]] = x[2]; } }); if (dirty) { up(4, ac, 1); dirty = 0; }
      gl.uniform1f(uk, f - i); gl.uniform1f(ua, turn * D); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    cv.width = cv.height = Math.min(1400, Math.round(box.clientWidth * Math.min(3, window.devicePixelRatio || 1))) || 800;
    box.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, p: pull }; }); addEventListener("pointermove", function (e) { if (drag) pull = drag.p + (e.clientX - drag.x) * .32; }); ["pointerup", "pointercancel"].forEach(function (k) { addEventListener(k, function () { drag = null; }); });
    if (document.fonts && document.fonts.load) document.fonts.load('200px "' + cfg.script + '"').then(function () { M.art(); }, function () {});
    return M;
  };
})();
