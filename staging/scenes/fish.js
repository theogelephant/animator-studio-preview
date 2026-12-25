/* scenes/fish.js: a goldfish in a bowl on the living room table. A pipe breaks, the water goes up over the camera, and he finally gets to see the house. Then the water goes down.
   One photo of the room, one of the kitchen, one of the fish. The water, its light, the way he swims and the bubbles are worked out here.
   SebaFish.create({canvas, base}).start() then draw(SebaFish.at(t, wide)) */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,W,F,E;uniform float T,A,Z;uniform sampler2D room_,kitchen_,fish_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  /* p: photo coordinates, 1.5 wide and 1 high. Under the photo the rug goes on */
  vec3 pic(vec2 p,float l){vec2 u=vec2(p.x/1.5,p.y);float k=W.y;vec2 q=u;if(k>.5)q.y=q.y>.992?1.984-q.y:q.y;else{if(E.z<0.)q.x=1.-q.x;if(q.y>.99)q.y=.99-abs(mod(q.y-.99,.18)-.09-.0)*-1.-.09;}q.y=abs(q.y);q.x=1.-abs(1.-abs(q.x));vec2 c=clamp(q,.003,.997);vec3 a=vec3(0.);if(k<1.)a=lin(textureLod(room_,c,l).rgb);if(k>0.)a=mix(a,lin(textureLod(kitchen_,c,l).rgb)*.95,k);return a;}
  /* light through moving water */
  float ca(vec2 p,float t){mat2 m=mat2(1.2,.9,-.9,1.2);float c=1.;vec2 i=p;for(int n=0;n<4;n++){float k=t*(1.-.35/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.0055),p.y/(cos(i.y+k)/.0055)));}c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.6);}
  float cau(vec2 p,float t){vec2 q=mod(p*6.2831,6.2831)-250.;return ca(q,t);}
  /* the fish. d: from his middle, in lengths of his body */
  vec4 fish(vec2 d,out float bump){float c=cos(F.w),s=sin(F.w);d=mat2(c,-s,s,c)*d;float yw=E.y;float sx=mix(.18,1.,abs(cos(yw)))*sign(cos(yw)+1e-4);d.x/=sx;
    bump=0.;if(abs(d.x)>.62||abs(d.y)>.5)return vec4(0.);
    float b=clamp((.18-d.x)/.68,0.,1.);float ph=E.x-b*2.7;float am=b*b;float z=sin(ph)*am;/* the tail comes and goes: it gets shorter and it leans */
    d.x-=.0;float x=.18-(.18-d.x)*(1.+.0*z);if(d.x<.18){float sh=1.-.20*am*(.5+.5*cos(ph*2.));x=.18-(.18-d.x)/sh;}
    float y=d.y-.055*z*b-.012*sin(E.x-1.2)*(d.x-.1);y+=.018*sin(E.x*1.3+d.x*16.)*smoothstep(.10,.34,abs(d.y));
    vec2 u=vec2(.5+x,.5+y*1536./1135.);if(u.x<.0||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);
    vec4 f=textureLod(fish_,u,max(0.,log2(1536.*V.z/(F.z*float(textureSize(room_,0).x>0?1:1))/900.)));f.rgb=lin(f.rgb);bump=cos(ph)*am;f.rgb*=1.+.28*bump;f.a=smoothstep(.22,1.,f.a);return f;}
  void main(){vec2 vq=vec2(v.x,1.-v.y);
    vec2 s=vq;vec2 sv=vec2((vq.x-.5)*A,vq.y);
    /* where the water is, on the lens */
    float wv=.010*sin(sv.x*7.+T*2.1)+.007*sin(sv.x*13.-T*2.9)+.022*sin(sv.x*2.4+T*1.15)+.006*(ns(vec2(sv.x*9.,T*1.4))-.5);
    float mv=1.+2.2*Z;float L=W.x+wv*mv;float dw=vq.y-L;bool un=dw>0.;float dp=max(dw,0.);
    vec2 w0=vec2(V.x+(vq.x-.5)*V.z,V.y+(vq.y-.5)*V.w);vec3 c;
    if(!un){c=pic(w0,0.);
      /* just over the water: the top of it, going away */
      float n=smoothstep(-.050*mv,0.,dw);if(n>0.&&W.x<1.05){vec2 r=w0;float f=1./(.012+max(-dw,0.));r.y=V.y+(2.*L-vq.y-.5)*V.w*1.;r.x+=.010*sin(f*.55+T*3.)+.012*(ns(vec2(sv.x*22.,f*.35-T*2.))-.5);r.y+=.02*(ns(vec2(sv.x*30.,f*.5+T*2.))-.5);vec3 k=pic(r,2.)*vec3(.62,.80,.82)+vec3(.03,.06,.06);c=mix(c,k,n*n*.92);}
      c*=1.-.10*smoothstep(.0,.6,1.-W.x)*(1.-W.w*0.);
    }else{
      vec2 rf=vec2(sin(w0.y*24.+T*1.6)+sin(w0.y*11.-T*1.1+w0.x*7.),cos(w0.x*19.+T*1.3)+sin(w0.x*9.+w0.y*8.-T*.9))*.0032;
      float ed=exp(-dp*26.);rf+=vec2(sin(sv.x*31.+T*3.),1.)*ed*.022;
      vec2 p=w0*1.+rf;p=vec2(V.x,V.y)+(p-V.xy)/1.06;/* water makes everything look closer */
      vec3 a=pic(p,1.2)*.55+pic(p+rf*1.8,2.6)*.45;
      float cc=cau(p*vec2(1.1,1.5)+vec2(0.,T*.01),T*.75)*.75+cau(p*2.1+.3,T*.95+4.)*.35;a*=.62+1.05*cc*(.45+.55*smoothstep(1.1,.3,p.y));
      /* the color of the water */
      a*=vec3(.42,.86,.86);float fog=1.-exp(-(.55+1.5*dp*.35+W.z*5.));vec3 deep=mix(vec3(.045,.235,.260),vec3(.010,.070,.105),smoothstep(0.,1.,dp));
      a=mix(a,deep*(1.+.6*fb(sv*2.+T*.08)),clamp(fog*.62+W.z*.38,0.,1.));
      /* rays from above */
      float an=(sv.x+.25)/(dp+.9);float ry=pow(ns(vec2(an*13.+T*.10,T*.16)),2.2)*.9+pow(ns(vec2(an*29.-T*.14,T*.2+7.)),3.)*.6;a+=vec3(.30,.62,.58)*ry*exp(-dp*2.1)*.55;
      /* the surface seen from below */
      float sf=exp(-dp*9.);float rp=ns(vec2(sv.x*9./(dp*3.+.25)+T*.7,1./(dp+.05)*.8-T*1.3));a+=vec3(.55,.80,.76)*sf*(.18+.55*rp*rp);
      /* small things that float in it */
      for(int k=0;k<3;k++){float fk=float(k);vec2 g=sv*(9.+fk*7.)+vec2(T*.12*(fk-1.),T*.10+fk*3.);g+=V.xy*(3.+fk);vec2 id=floor(g);vec2 e=g-id-.5-.6*(vec2(h1(id+fk),h1(id+fk+9.))-.5);a+=vec3(.5,.75,.7)*.10*step(.55,h1(id+fk*5.))*smoothstep(.07,.0,length(e));}
      c=a;}
    /* the shadow and the fish */
    vec2 sc=vec2(V.x+(vq.x-.5)*V.z,V.y+(vq.y-.5)*V.w);
    if(F.z>.001){vec2 d=(sc-F.xy)/F.z;float bp;vec4 f=fish(d,bp);if(f.a>.004&&(un||E.w>.5)){vec3 k=f.rgb;float big=smoothstep(.12,.45,F.z/V.z);if(E.w>.5&&!un){k*=1.05;}else{float cc=cau(d*.55+vec2(.2,.1),T*.95);k*=mix(vec3(.62,.86,.80),vec3(.92,1.,.93),big)*(.78+.85*cc*smoothstep(.30,-.30,d.y));k*=.92+.35*smoothstep(.1,-.35,d.y);k=mix(k,vec3(.030,.17,.19),(1.-big)*.34+W.z*.30*(1.-big));}
      c=mix(c,k,f.a*(E.w>.5?.94:1.));}
      if(E.w>.5){/* the shine of the glass goes over him */vec3 g=textureLod(room_,vec2(E.z<0.?1.-sc.x/1.5:sc.x/1.5,sc.y),0.).rgb;float hi=smoothstep(.90,1.,min(g.r,min(g.g,g.b)));if(!un)c=mix(c,vec3(1.),hi*f.a*.8);}}
    /* bubbles */
    if(un)for(int k=0;k<14;k++){float fk=float(k),sp=.16+.14*h1(vec2(fk,3.)),t0=T*sp+h1(vec2(fk,1.))*3.;float y=1.15-fract(t0)*1.3,x=(h1(vec2(fk,floor(t0)))-.5)*A*1.1+.012*sin(T*5.+fk*2.);float r=.0035+.0075*h1(vec2(fk,8.));if(y<L+.01)continue;vec2 e=(sv-vec2(x,y))/r;float d=length(e);if(d<1.){float rim=smoothstep(.55,1.,d);c=mix(c,c*1.15+vec3(.25,.42,.40)*rim,.8);c+=.9*smoothstep(.35,.0,length(e-vec2(-.35,-.40)));}}
    /* the line of the water on the glass */
    if(W.x<1.06&&W.x>-.06){float th=.0060*mv;float l=abs(dw);c=mix(c,c*.35+vec3(.02,.08,.09),smoothstep(th*1.5,0.,abs(dw-th*.8))*.75);c+=vec3(.85,1.,.97)*smoothstep(th*.55,0.,abs(dw+th*.15))*(.35+.65*ns(vec2(sv.x*14.+T*2.,T)));
      /* splashes while it goes up */if(Z>.01&&dw<0.){vec2 g=vec2(sv.x*26.,vq.y*26.+T*2.*0.);vec2 id=floor(g);float h=h1(id+floor(T*3.)*0.);vec2 e=g-id-.5-.5*(vec2(h1(id+2.),h1(id+5.))-.5);float on=step(1.-.30*Z*exp(dw*9.),h);float r=.10+.22*h1(id+8.);float d=length(e*vec2(1.,.8));if(d<r&&on>0.){c=pic(sc+e*.05,1.)*.95+.35*smoothstep(r*.4,0.,length(e+vec2(r*.35,r*.35)));}}}
    c*=W.w;c=c/(1.+c*.12);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),un?.62:.12);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=vq-.5;c*=1.-.35*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["room", "kitchen", "fish"], RP = {}, AL = { fish: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform4f(U.V, s.cx, s.cy, s.z * a, s.z); g.uniform4f(U.W, s.lv, s.kit, s.murk, s.lum); g.uniform4f(U.F, s.fx, s.fy, s.fw, s.fr); g.uniform4f(U.E, s.beat, s.yaw, s.fin, s.bowl); g.uniform1f(U.T, s.t); g.uniform1f(U.A, a); g.uniform1f(U.Z, s.st || 0); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* the bowl in the photo: its middle and its size (photo is 1.5 wide, 1 high) */
  var BX = .3977, BY = .6487, BR = .1076;
  function at(t, wd) {
    var BX = wd ? 1.1023 : .3977;
    var o = { t: t, st: 0, kit: 0, murk: 0, bowl: 0, fin: wd ? -1 : 1, yaw: 0, fr: 0, beat: t * 5.2, lum: ease(lin(t, 0, .8)) }, a = ease(lin(t, 0, 4.2)), k, u;
    /* the camera looks at the table */
    var Z0 = wd ? .84 : 1.02, Z1 = wd ? .78 : .86, X0 = wd ? .75 : BX + .02, X1 = wd ? .75 : BX, Y0 = wd ? .57 : .80, Y1 = wd ? .60 : .82;
    o.z = mx(Z0, Z1, a); o.cx = mx(X0, X1, a); o.cy = mx(Y0, Y1, a);
    /* the water goes up over the lens */
    var up = lin(t, 3.5, 6.7), top = wd ? .10 : .115; o.lv = mx(1.09, top, up * up * (3 - 2 * up)); o.st = Math.min(lin(t, 3.4, 3.9), 1 - lin(t, 6.2, 7.2));
    var hw = Math.min(wd ? 1.78 : .5, 2) * o.z * .5;
    if (t < 7.1) { /* at home, in the bowl */
      u = Math.sin(t * .55 + .5); o.fw = .085; o.fx = BX + u * .040; o.fy = BY + .022 + .012 * Math.sin(t * 1.3); o.yaw = Math.cos(t * .55 + .5) > 0 ? 0 : 3.1416; var tn = Math.cos(t * .55 + .5); o.yaw = mx(3.1416, 0, ease(lin(tn, -.35, .35))); o.fr = .10 * Math.sin(t * .9); o.bowl = 1;
      if (t > 6.35) { k = ease(lin(t, 6.35, 7.1)); o.fy = mx(o.fy, BY - BR * 1.15, k); o.fr = -.7 * k; o.yaw = mx(o.yaw, 0, k); o.bowl = o.lv < .45 ? 0 : 1; }
    } else if (t < 11.6) { /* out, and towards us */
      k = lin(t, 7.1, 11.6); var e = ease(lin(k, 0, .62)), q = lin(k, .60, 1); o.fw = mx(.085, wd ? .74 : .43, e * e); var sx = BX - .02 + (wd ? -.17 : .06) * e; o.fx = sx + Math.sin(k * 3.1) * .02 + q * q * (wd ? 1.05 : .62); o.fy = mx(BY - BR * 1.15, o.cy - (wd ? .03 : .10) * o.z, ease(lin(k, 0, .55))) + .012 * Math.sin(t * 2.1); o.fr = mx(-.7, .0, ease(lin(k, 0, .4))) + .05 * Math.sin(t * 1.7); o.beat = t * 5.2 + q * q * 5; o.cx += q * q * .10;
      o.murk = ease(lin(t, 10.7, 11.6));
    } else if (t < 16.5) { /* the kitchen */
      k = lin(t, 11.6, 16.5); o.kit = 1; o.murk = Math.max(1 - ease(lin(t, 11.6, 12.7)), ease(lin(t, 15.7, 16.5))); o.z = wd ? mx(.92, .80, k) : mx(.98, .88, k); o.cx = wd ? mx(.70, .84, k) : mx(.62, .98, ease(k)); o.cy = wd ? .54 : .72; var hh = o.z * (wd ? .89 : .23);
      e = lin(t, 11.8, 16.6); o.fw = wd ? .50 : .33; o.fx = o.cx + mx(-hh - o.fw * .7, hh + o.fw * .7, e + .10 * Math.sin(e * 6.283)); o.fy = o.cy - (wd ? .02 : .13) * o.z + .035 * Math.sin(e * 7.5); o.fr = -.12 * Math.cos(e * 7.5); if (wd) o.fx += .12;
    } else { /* and the water goes away */
      k = ease(lin(t, 16.5, 21.5)); o.murk = 1 - ease(lin(t, 16.5, 17.3)); var dn = lin(t, 17.1, 19.5); o.lv = mx(top, 1.09, dn * dn * (3 - 2 * dn)); o.st = Math.min(lin(t, 17.1, 17.5), 1 - lin(t, 19.0, 19.7)) * .5; o.z = mx(Z1, wd ? .55 : .60, k); o.cx = mx(X1, wd ? .98 : BX, k); o.cy = mx(Y1, wd ? .63 : .765, k); o.bowl = 1;
      o.fw = mx(.085, .092, k); o.yaw = 0; o.fx = BX + .012 + .006 * Math.sin(t * .8); o.fy = BY + .024 + .008 * Math.sin(t * 1.1); o.fr = .10; o.beat = t * 3; if (t > 23) { u = Math.sin((t - 23) * .5); o.fx = BX + .012 + .03 * u + .006 * Math.sin(t * .8); o.yaw = mx(3.1416, 0, ease(lin(Math.cos((t - 23) * .5), -.35, .35))); }
    }
    return o;
  }
  G.SebaFish = { create: create, at: at, end: 24 };
})(window);
