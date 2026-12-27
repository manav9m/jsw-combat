/* Photo reliefs: every pixel comes straight from a photograph and hangs on the measured surface it was taken of.
   Each photo has three layers: the relief itself, the background carried on behind its edges, and a plain sheet that closes the last gaps. */
import * as T from 'three';
const VS = `varying vec3 q;uniform vec4 r0,r1,r2;uniform float push;void main(){vec3 c=position;vec4 X=vec4(c.x,-c.z,c.y,1.);q=vec3(dot(r0,X),dot(r1,X),dot(r2,X));gl_Position=projectionMatrix*modelViewMatrix*vec4(c,1.);gl_Position.z+=push*gl_Position.w;}`;
const FS = `precision highp float;varying vec3 q;uniform sampler2D map;uniform vec4 k;uniform float feather,op,pad;void main(){vec2 u=vec2(q.x/q.z*k.x+k.z,q.y/q.z*k.x*k.y+k.w),e=min(u,1.-u);float a,b=0.;if(pad>0.){vec2 o=max(-e,0.);float l=length(vec2(o.x,o.y/k.y))/pad;a=1.-smoothstep(0.,1.,l);b=min(l*9.,5.5);}else a=smoothstep(0.,feather,min(e.x,e.y/k.y));gl_FragColor=vec4(texture2D(map,clamp(u,.0008+b*.004,.9992-b*.004),b).rgb,a*op);}`;
async function bitmap(b, max) { let i; try { i = await createImageBitmap(b); } catch { i = await new Promise((r, j) => { const m = new Image(); m.onload = () => { URL.revokeObjectURL(m.src); r(m); }; m.onerror = j; m.src = URL.createObjectURL(b); }); }
  const w = i.width; if (w <= max) return i; const c = document.createElement('canvas'); c.width = max; c.height = Math.round(i.height * max / w); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); i.close?.(); return c; }
export async function loadSet(base, name, max, aniso) {
  const A = await fetch(base + name + '.bin').then(r => { if (!r.ok) throw new Error(name + ' ' + r.status); return r.arrayBuffer(); }), n0 = new DataView(A).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(A, 4, n0))), M = H.m, B = A.slice(4 + n0), part = f => new Blob([new Uint8Array(B, ...H.f[f])], { type: 'image/webp' });
  const set = new T.Group(), jobs = [], tex = {}; set.name = name; set.userData.cams = []; let first = true;
  for (const n in M) { const m = M[n], R = m.cam.R, t = m.cam.t; set.userData.cams.push(m.cam);
    for (const [o, nv, oi, ni, big, file, layer, lo, st] of m.l) { const Q = new Uint16Array(B.slice(o, o + nv * 6)), P = new Float32Array(nv * 3); for (let i = 0; i < P.length; i += 3) { P[i] = lo[0] + Q[i] * st[0]; P[i + 2] = -(lo[1] + Q[i + 1] * st[1]); P[i + 1] = lo[2] + Q[i + 2] * st[2]; }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(new T.BufferAttribute(big ? new Uint32Array(B.slice(oi, oi + ni * 4)) : new Uint16Array(B.slice(oi, oi + ni * 2)), 1));
      const u = { map: { value: null }, r0: { value: new T.Vector4(R[0], R[1], R[2], t[0]) }, r1: { value: new T.Vector4(R[3], R[4], R[5], t[1]) }, r2: { value: new T.Vector4(R[6], R[7], R[8], t[2]) }, k: { value: new T.Vector4(m.cam.f, m.cam.asp, m.cam.cx, m.cam.cy) }, feather: { value: first ? .022 : .014 }, pad: { value: layer ? 0 : .155 }, op: { value: 1 }, push: { value: layer === 1 ? (first ? .0024 : .0012) : 0 } };
      const s = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, side: T.DoubleSide, transparent: true, depthWrite: layer > 0, depthTest: layer > 0 })); s.frustumCulled = false; s.renderOrder = first ? [.5, 1, 3][layer] : [0, 1, 2][layer]; set.add(s);
      tex[file] ||= bitmap(part(file), layer === 2 ? max : 1408).then(b => { const x = new T.Texture(b); x.flipY = false; x.colorSpace = T.NoColorSpace; x.minFilter = T.LinearMipmapLinearFilter; x.anisotropy = aniso; x.needsUpdate = true; x.onUpdate = () => { b.close?.(); x.onUpdate = null; }; return x; }); jobs.push(tex[file].then(x => u.map.value = x)); }
    first = false; }
  await Promise.all(jobs); set.userData.free = () => { set.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.uniforms.map.value?.dispose(); o.material.dispose(); } }); }; return set;
}
export function pose(c) { // the photographer's camera: place and direction in page axes
  const R = c.R, t = c.t, p = [0, 1, 2].map(i => -(R[i] * t[0] + R[3 + i] * t[1] + R[6 + i] * t[2])), ax = i => new T.Vector3(R[i * 3], R[i * 3 + 2], -R[i * 3 + 1]);
  return { p: new T.Vector3(p[0], p[2], -p[1]), q: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(ax(0), ax(1).negate(), ax(2).negate())), h: Math.atan(.5 / c.f), v: Math.atan(.5 / (c.f * c.asp)) };
}
