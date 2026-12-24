/* scenes/roof.js: the engine of the Animator's "storm-to-sunrise" story, built from the ALERO site (Seba-brain animator/scenes/roof/). SebaRoof.createFilm(canvas, {media, name}) */
(function(){
/* One canvas, one shot. A real photo of a house, a roof rendered to fit it, real storm and sunrise skies.
   Places are in photo units: 1500 wide, 1000 high. */
const VS = "attribute vec2 p;uniform vec4 box,cam;varying vec2 u,w;void main(){u=p;w=box.xy+p*box.zw;gl_Position=vec4((w.x-cam.x)*cam.z,-(w.y-cam.y)*cam.w,0.,1.);}";
const HEAD = `precision highp float;varying vec2 u,w;uniform float T;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}vec3 enc(vec3 c){c=max(c,0.);c=c*(1.+c*.06)/(1.+c*.32);return pow(c,vec3(.4545));}
uniform vec3 amb,sun;uniform vec4 fl;uniform float line;
/* light shared by house and roof: sky, lightning, and the sun line that slides down as it rises */
float sunny(vec2 w){float e=w.y+(w.x-750.)*.10+18.*n2(w*.012);return 1.-smoothstep(line-46.,line+46.,e);}
`;
const FS = {
  sky: `uniform sampler2D storm,dawn,word,b1,b2;uniform vec4 nb,sb,db,q1,q2;uniform vec3 night;uniform float open,gold,wash,part;
  vec4 at(sampler2D s,vec4 b){vec2 q=(w-b.xy)/b.zw;return texture2D(s,clamp(q,.002,.998));}
  float bolt(sampler2D s,vec4 b){vec2 q=(w-b.xy)/b.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 0.;return texture2D(s,q).r;}
  vec3 cl(vec2 q){vec2 v=vec2(.055,.006)+.05*vec2(n2(q*3.+3.)-.5,n2(q*3.+9.)-.5);float a=fract(T*.045),b=fract(a+.5);vec2 d=vec2(T*.0022,0.);vec3 A=lin(texture2D(storm,abs(mod(q-v*a-d,2.)*1.-1.)).rgb),B=lin(texture2D(storm,abs(mod(q-v*b-d+.13,2.)-1.)).rgb);return mix(A,B,abs(a*2.-1.));}
  void main(){vec2 q=(w-sb.xy)/sb.zw;vec3 s=cl(q);float l=dot(s,vec3(.3,.5,.2));
    vec3 c=s*night*(.55+1.1*smoothstep(.02,.25,l));
    /* the flash is inside the cloud: thin parts light up, thick parts stay dark */
    float g1=exp(-pow(length((w-fl.xy)/vec2(620.,520.)),1.5));c+=vec3(.62,.74,1.)*fl.z*(g1*(.03+11.*l*l+.9*l)+.25*l*l+.03*l);
    float n=0.,wisp=smoothstep(.38,.90,n2(w*vec2(.0042,.0075)+vec2(-T*.10,T*.012))*.65+l*1.1);
    vec2 k=(w-nb.xy)/nb.zw;vec2 nt=vec2(0.);if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.)nt=texture2D(word,k).rg;n=nt.r;
    float bo=bolt(b1,q1)*fl.z*step(fl.w,.5)+bolt(b2,q2)*fl.z*step(.5,fl.w);
    c+=vec3(.80,.88,1.)*(bo*bo*5.+bo*.35)*(1.-n*part);
    /* sunrise shows where the cloud is thin first */
    float m=smoothstep(0.,.5,open*1.8-.32-(l*1.5+.35*n2(w*.006))*.75);vec3 d=lin(at(dawn,db).rgb);float dg=dot(d,vec3(.33));d=max(mix(vec3(dg),d,1.12),0.)*1.75;c=mix(c,max(d,c*.96*(1.-smoothstep(.5,.95,open))),m);
    float edge=smoothstep(.0,.9,k.y);vec3 cold=vec3(.40,.50,.64)*(.30+2.6*l)*(1.18-.5*edge)+vec3(.80,.90,1.05)*fl.z*(.45+1.7*g1);vec3 warm=mix(vec3(1.25,1.12,.96),vec3(1.35,.93,.58),edge);
    vec3 nc=mix(cold,warm,gold);c=mix(c,nc,n*(1.-wisp*mix(.62,.30,gold)*(1.-.45*fl.z))*(1.-wash)*part);c+=mix(vec3(.10,.14,.22)*(.4+fl.z*2.),vec3(.22,.12,.04),gold)*nt.g*(1.-n)*(1.-wash)*part;
    c=mix(c,vec3(1.0,1.16,1.28),wash);gl_FragColor=vec4(enc(c),1.);}`,
  roof: `uniform sampler2D a,b;uniform float gain,mixx,lift;uniform vec3 t0,t1;void main(){vec4 k=texture2D(a,u);if(k.a<.004)discard;vec3 c=lin(k.rgb/k.a)*gain;float s=texture2D(b,u).r*3.;float g=dot(c,vec3(.33));
    float e=smoothstep(-.06,.06,mixx*1.25-.12-(w.x-600.)/760.+(w.y-250.)/900.);vec3 t=mix(t0,t1,e);c=mix(c,vec3(g),step(1.02,max(t.r,t.g)))*t;
    vec3 o=c*amb*(1.+.7*lift)+c*s*vec3(.80,.92,1.15)*fl.z*1.5+c*(.35+s*1.25)*sun*sunny(w);gl_FragColor=vec4(enc(o),1.)*k.a;}`,
  house: `uniform sampler2D a,b;uniform float power,done,wet;
  float A(float y){return texture2D(b,vec2(u.x,clamp((y-160.)/320.,.002,.998)*.44444)).r;}
  float R(float y){return (y<241.||y>479.)?0.:texture2D(b,vec2(u.x,.44444+(y-240.)/240.*.33333)).r;}
  float E(float y){return (y<541.||y>699.)?0.:texture2D(b,vec2(u.x,.77777+(y-540.)/160.*.22222)).r;}
  float lamp(vec2 p,float r){vec2 d=(w-p)/r;d.y*=d.y<0.?1.5:.72;return 1./(1.+dot(d,d)*dot(d,d)*.6+dot(d,d)*2.);}
  void main(){float y=w.y;float al=(y<162.?0.:A(y));float ro=R(y);al*=1.-ro*(1.-done);if(al<.003)discard;
    vec3 c=lin(texture2D(a,vec2(u.x,min(u.y,.999))).rgb);float fade=1.;
    float gr=smoothstep(742.,760.,y);float pool=lamp(vec2(819.,560.),70.)*1.1+lamp(vec2(1308.,560.),70.)*1.1+lamp(vec2(712.,560.),62.)*.9*step(622.,w.x)*step(w.x,792.)+.5*lamp(vec2(415.,650.),110.)*step(w.x,612.);
    /* wet ground holds the lights as long streaks */
    float rp=n2(vec2(w.x*.09,y*.55))*.6+n2(vec2(w.x*.3,y*1.3-T*2.))*.4;float st=0.;st+=exp(-pow((w.x-819.)/15.,2.))+exp(-pow((w.x-1308.)/15.,2.))+.5*exp(-pow((w.x-705.)/34.,2.))+.55*exp(-pow((w.x-415.)/70.,2.));st*=gr*exp(-(y-745.)/150.)*(.35+rp);
    vec3 night=c*amb;vec3 o=night+c*pool*vec3(1.75,.86,.33)*power*(1.-gr*.45)+st*vec3(.34,.17,.06)*power*wet;
    o+=E(y)*mix(vec3(2.0,1.05,.42),vec3(1.25,.62,.22),step(800.,w.x)*step(w.y,610.))*power*(.93+.07*n2(vec2(T*9.,1.)));
    float f=fl.z*(.55+.45*smoothstep(500.,170.,y))*(1.+.35*(w.x-750.)/750.);o+=c*vec3(.72,.84,1.10)*f*.85+gr*wet*vec3(.10,.12,.16)*fl.z*rp;
    o+=c*sun*sunny(w);gl_FragColor=vec4(enc(o),1.)*al;}`,
  rain: `uniform vec4 res;uniform float amt;uniform vec3 col;
  float layer(vec2 p,float sc,float sp,float len,float th){p*=sc;p.x+=p.y*.16;float cx=floor(p.x);float r=h2(vec2(cx,sc));p.y=p.y/len-T*sp*(.8+.4*r)-r*17.;float cy=floor(p.y);float q=h2(vec2(cx*1.7+cy*3.1,cy+sc));vec2 f=vec2(fract(p.x)-.5-(q-.5)*.6,fract(p.y));float on=step(q,th);float d=smoothstep(.075,.0,abs(f.x))*smoothstep(0.,.35,f.y)*smoothstep(1.,.75,f.y);return d*on*(.35+.65*fract(q*7.3));}
  void main(){vec2 p=vec2(u.x*res.x,-u.y*res.y)/res.z;p=vec2(p.x,p.y);float a=layer(p,26.,3.1,5.5,.55)*.30+layer(p+3.7,15.,2.7,5.,.50)*.42+layer(p+9.1,7.5,2.4,4.6,.30)*.55;
    float mist=(n2(vec2(u.x*3.-T*.5,u.y*5.-T*.25))*.6+n2(vec2(u.x*8.-T*1.1,u.y*11.))*.4)*smoothstep(.35,1.,u.y)*.10;float k=(a*.55+mist)*amt;gl_FragColor=vec4(col*k,k*.35);}`
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, seg = (x, a, b) => clamp((x - a) / (b - a)), sm = x => (x = clamp(x), x * x * (3 - 2 * x)), S = (x, a, b) => sm(seg(x, a, b));
const kf = (K, t, e = sm) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return mix(K[i - 1][1], K[i][1], e((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
const v3 = (a, b, k) => a.map((x, i) => mix(x, b[i], k));
const END = 13, NF = 120;
const TINT = [[1, 1, 1], [2.6, 1.08, .74], [1.05, 1.62, 1.30], [3.5, 2.95, 2.25], [2.05, 1.62, 1.22]];
const FR = [[1.2, 0], [2.3, 8], [5.0, 47], [5.75, 47.4], [7.0, 64], [7.95, 81], [9.75, 119]], CUT = 4.5;
/* lightning: two quick beats and a fade */
const beat = x => x < 0 ? 0 : Math.exp(-x * 11) + (x > .19 ? .85 * Math.exp(-(x - .19) * 5.5) : 0);

function createFilm(canvas, { media = "media/", name = "ALERO", film = null } = {}) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: !!film }); if (!gl) return null;
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; }, P = {};
  for (const k in FS) { const o = gl.createProgram(); gl.attachShader(o, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(o, sh(gl.FRAGMENT_SHADER, HEAD + FS[k])); gl.bindAttribLocation(o, 0, "p"); gl.linkProgram(o); const U = {}, n = gl.getProgramParameter(o, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(o, i); U[a.name] = [gl.getUniformLocation(o, a.name), a.type]; } P[k] = { o, U }; }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
  const put = (t, s) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); };
  const BO = { premultiplyAlpha: "premultiply", colorSpaceConversion: "none" }, get = async u => { const r = await fetch(media + u); if (!r.ok) throw new Error(u); return r.blob(); };
  const TX = {}, load = async (n, u) => { const b = await createImageBitmap(await get(u), BO); TX[n] = TX[n] || tex(); put(TX[n], b); b.close && b.close(); };
  let W = 1, H = 1, dpr = 1, q = 1, phone = true, T = 0, cam, asp = 1, NB = [0, 0, 1, 1];
  const draw = (k, box, U = {}, c = cam) => { const p = P[k]; gl.useProgram(p.o); let u = 0; const all = { box, cam: c, T, ...L, ...U };
    for (const n in p.U) { const [l, ty] = p.U[n], v = all[n]; if (v === undefined) { console.error(k, "needs", n); continue; } if (ty === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, u++); } else if (ty === gl.FLOAT) gl.uniform1f(l, v); else if (ty === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (ty === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else gl.uniform4fv(l, v); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  /* ---- roof pictures: all kept small and ready, the ones near the scroll opened at full size ---- */
  const F = Array(NF).fill(null), G = Array(NF).fill(null), BL = Array(NF).fill(null), HI = new Map(); let shown = "", way = 1, lastF = 0;
  const small = b => createImageBitmap(b, { ...BO, resizeWidth: 560, resizeQuality: "medium" }).catch(() => createImageBitmap(b, BO));
  const sharp = i => { for (const j of [i, i + way, i + 2 * way, i - way]) if (BL[j] && !HI.has(j) && HI.size < 7) { HI.set(j, null); createImageBitmap(BL[j], BO).then(b => { HI.has(j) ? HI.set(j, b) : b.close(); }, () => HI.delete(j)); } for (const [j, b] of HI) if (Math.abs(j - i) > 4) { HI.delete(j); b && b.close(); } };
  /* 12 files of 10 pictures each; the first one holds the whole film in big steps, the others fill the gaps */
  const blob = (b, type) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < a.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type }); };
  const pack = async n => { for (let k = 0; k < 4; k++) try { for (const [i, a, b] of JSON.parse(await (await get(`r${String(n).padStart(2, "0")}.json`)).text())) { if (F[i]) continue; const c = blob(a, "image/webp"); G[i] = await createImageBitmap(blob(b, "image/jpeg"), BO); BL[i] = c; F[i] = await small(c); } return; } catch (e) { await new Promise(r => setTimeout(r, 600 * (k + 1))); } };
  const frames = async () => { let n = 1; await pack(0); const w = async () => { while (n < 12) await pack(n++); }; await Promise.all([w(), w(), w()]); };
  const near = f => { for (let d = 0; d < NF; d++) { if (F[f - d]) return f - d; if (F[f + d]) return f + d; } return -1; };
  const word = () => { const c = document.createElement("canvas"), w = c.width = phone ? 1200 : 2048, h = c.height = Math.round(w * NB[3] / NB[2]), x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.font = '800 400px "Archivo"'; x.fontStretch = phone ? "semi-condensed" : "expanded"; x.fontKerning = "normal"; try { x.letterSpacing = "-6px"; } catch (e) { } const m = x.measureText(name), tw = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; let sx = w * .95 / tw, sy = Math.min(h * .84 / th, sx * (phone ? 2.35 : 1.25)); sx = Math.min(sx, sy * 1.25);
    const dr = col => { x.setTransform(sx, 0, 0, sy, (w - tw * sx) / 2 + m.actualBoundingBoxLeft * sx, h * .95 - m.actualBoundingBoxDescent * sy); x.fillStyle = col; x.fillText(name, 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); }; x.filter = `blur(${w / 40}px)`; dr("#0f0"); x.filter = "none"; x.globalCompositeOperation = "lighter"; dr("#f00"); TX.word = TX.word || tex(); put(TX.word, c); };
  let L = {};
  const api = { F, HI, frames, TINT,
    size() { const r = canvas.getBoundingClientRect(); if (!r.width) return; asp = r.height / r.width; phone = asp > 1; dpr = film ? devicePixelRatio : Math.min(devicePixelRatio || 1, phone ? 2.5 : 2) * q; W = canvas.width = Math.round(r.width * dpr); H = canvas.height = Math.round(r.height * dpr); gl.viewport(0, 0, W, H);
      const w0 = api.w0 = phone ? Math.min(1240, 1240) : Math.min(1500, 1000 / asp * 1.02), h0 = w0 * asp; api.top0 = phone ? 1004 - h0 : 762 - h0;
      NB = phone ? [775 - w0 * .475, 262 - w0 * .80, w0 * .95, w0 * .80] : [750 - w0 * .47, api.top0 + h0 * .095, w0 * .94, 262 - api.top0 - h0 * .095 + 20]; word(); },
    /* t: place in the story, time: clock, m: the look up into the morning sky after it */
    draw(t, time, m = 0) { T = time; const w0 = api.w0, h0 = w0 * asp;
      /* camera */
      const C = phone ? { x: [[0, 775], [1.2, 775], [2.7, 1040], [6, 1030], [9.2, 1010], [11, 775]], w: [[0, w0], [1.2, w0 * .985], [2.9, 600], [4.6, 540], [6, 585], [9.2, 620], [11.1, w0]], b: 1004 } : { x: [[0, 750], [1.2, 750], [2.8, 965], [9.4, 975], [11, 750]], w: [[0, w0], [1.2, w0 * .985], [2.9, w0 * .70], [4.8, w0 * .64], [6, w0 * .68], [9.3, w0 * .70], [11.1, w0]], b: 762 };
      let cw = kf(C.w, t), cx = kf(C.x, t), ch = cw * asp, z = seg(cw, w0, w0 * .6), cy = C.b - ch / 2 - (phone ? 0 : kf([[1.2, 0], [2.9, 168], [9.3, 168], [11.1, 0]], t)); if (phone && ch < 1100) cy = Math.min(cy, 1004 - ch / 2);
      const shake = (1 - S(t, 5, 6)) * S(t, 1.5, 3); cx += shake * (Math.sin(T * 7.1) + Math.sin(T * 11.7)) * .9; cy += shake * Math.sin(T * 9.3) * .9 - (phone ? 2 : 0); cx = clamp(cx, cw / 2 + 1, 1499 - cw / 2); const up = sm(m) * ch * (phone ? .62 : .95); cy -= up;
      const K = (x, y, w) => [x, y, 2 / w, 2 / (w * asp)]; cam = K(cx, cy, cw);
      /* sky and name stand far away, so they grow less than the house */
      const far = (k, uk) => K(mix(775 + (phone ? 0 : -25), cx, k), mix(C.b - h0 / 2, cy + up, k) - up * uk, mix(w0, cw, k)), sc = far(.35, .35);
      /* lightning */
      let f = 0, side = 0, fx = 900, fy = 0; const storm = 1 - S(t, 5.0, 5.7);
      if (storm > 0) { const per = 4.6, i = Math.floor((T + 3.9) / per), r = (i * .618) % 1, x = (T + 3.9) - i * per - r * 1.6 - .1; f = beat(x) * .8; side = i % 2; for (const [a, s] of [[2.55, 0], [3.7, 1], [CUT, 0]]) if (t > a && t < a + .8) { const g = beat((t - a) * 2.1) * (a === CUT ? 1.5 : 1); if (g > f) { f = g; side = s; } } f *= storm; }
      const b1 = phone ? [560, api.top0 + 380, 620, 744] : [930, api.top0 - 60, 520, 480], b2 = phone ? [170, api.top0 + 280, 620, 795] : [30, api.top0 - 60, 470, 480]; fx = side ? b2[0] + b2[2] * .55 : b1[0] + b1[2] * .4; fy = (side ? b2[1] : b1[1]) + b1[3] * .5;
      const day = S(t, 5.2, 6.5), rise = S(t, 8.7, 11), power = t < CUT ? 1 : t < CUT + .12 ? .35 : t < CUT + .2 ? .7 : 0;
      L = { amb: v3(v3([.055, .082, .15], [.40, .49, .66], day), [.52, .56, .68], rise), sun: [1.30 * rise, .83 * rise, .43 * rise], fl: [fx, fy, f, side], line: mix(170, 1180, S(t, 8.9, 11.2)) };
      const sw = phone ? 2650 : 2000;
      draw("sky", [sc[0] - 1 / sc[2], sc[1] - 1 / sc[3], 2 / sc[2], 2 / sc[3]], { storm: TX.storm, dawn: TX.dawn, word: TX.word, b1: TX.bolt1, b2: TX.bolt2, nb: NB, sb: phone ? [775 - sw * .42, 480 - sw / 1.5, sw, sw / 1.5] : [-140, -590, 1800, 1200], db: phone ? [775 - 1000, 500 - 1880, 2000 * 1.42, 1880] : [-150, 480 - 1034, 1800, 1034], q1: b1, q2: b2, night: v3([.10, .135, .22], [.62, .74, .92], day), open: S(t, 7.7, 10.6), gold: S(t, 9.6, 11.2), wash: sm(m) * .86, part: Math.max(1 - S(t, 1.6, 2.7), phone ? S(t, 9.7, 10.7) : S(t, 12.5, 12.95)) }, sc);
      let fr = kf(FR, t, x => x); if (t < 2.4) fr = Math.max(0, fr + (1 - S(t, 1.8, 2.4)) * (2.2 + 2.2 * Math.sin(T * 6.3) * Math.sin(T * 1.7 + 1))); const i = clamp(Math.round(fr), 0, NF - 1); if (i !== lastF) { way = i > lastF ? 1 : -1; lastF = i; } sharp(i); const j = HI.get(i) ? i : near(i), big = HI.get(j);
      if (j >= 0) { const key = j + (big ? "h" : "l"); if (key !== shown) { TX.a = TX.a || tex(); TX.b = TX.b || tex(); put(TX.a, big || F[j]); put(TX.b, G[j]); shown = key; }
        if (!(t >= 0)) console.error('bad t', t); const ci = clamp((t - 11.25) / 1.25 * 4, 0, 4), c0 = Math.min(3, Math.floor(ci)), cm = t < 11.25 ? 0 : S(ci - c0, .15, .75); api.ci = Math.round(c0 + cm); draw("roof", [540, 0, 900, 480], { a: TX.a, b: TX.b, gain: api.gain, t0: t < 9.3 ? [1, 1, 1] : TINT[c0], t1: t < 9.3 ? [1, 1, 1] : TINT[c0 + 1], mixx: cm, lift: 1 - day }); }
      draw("house", [0, 0, 1500, 1010], { a: TX.house, b: TX.mask, power, done: 0, wet: 1 - S(t, 6, 9) });
      const rain = (1 - S(t, 5.0, 6.0)); if (rain > .01) draw("rain", [0, 0, 1, 1], { res: [W / dpr, H / dpr, phone ? 390 : 700, 0], amt: rain * (1 + .35 * S(t, 1.5, 3.5)), col: v3([.42, .50, .62], [.95, 1, 1.1], clamp(f)) }, [.5, .5, 2, 2]);
      return api; },
    gain: 1, get fr() { return lastF; },
    noname() { const c = document.createElement("canvas"); c.width = c.height = 2; const x = c.getContext("2d"); x.fillRect(0, 0, 2, 2); put(TX.word, c); },
    slower() { if (q > .55) { q *= .82; api.size(); } },
    async start() { await Promise.all([document.fonts.load('800 80px "Archivo"', name), load("storm", "storm.jpg"), load("dawn", "dawn.jpg"), load("bolt1", "bolt1.jpg"), load("bolt2", "bolt2.jpg")]); const n = innerWidth > innerHeight && innerWidth > 1000 ? "house-w" : "house-p"; await Promise.all([load("house", n + ".jpg"), load("mask", n + "-m.webp")]); api.size(); api.rest = frames(); await new Promise(r => { const c = () => F[0] ? r() : setTimeout(c, 30); c(); }); } };
  return api;
}

window.SebaRoof={createFilm:createFilm,END:END};
})();
