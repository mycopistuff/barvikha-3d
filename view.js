const T=THREE,canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.01,100),ctrl=new OrbitControls(camera,canvas);
ctrl.enableDamping=true;ctrl.dampingFactor=.14;ctrl.minDistance=.38;ctrl.maxDistance=14;ctrl.zoomSpeed=1.2;ctrl.autoRotateSpeed=1.7
const env=new T.HemisphereLight(0xfffaff,0xbcc9ec,1.83);scene.add(env)
function sun(x,y,z,c,p){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
sun(-3,5,4,0xfff1de,1.95);sun(4,2,2,0xd4e3ff,.88);sun(2,3,-4,0xcad9ff,2.2)
const grid=new T.GridHelper(12,48,0x9098a6,0x9098a6);
grid.material.transparent=true;grid.material.opacity=.20;grid.material.depthWrite=false;
grid.material.onBeforeCompile=s=>{s.vertexShader='varying float fade;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfade=1.-smoothstep(0.5,3.85,length(position.xz));');s.fragmentShader='varying float fade;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=fade;\n#include <opaque_fragment>')}
// compute the grid fade per fragment
grid.material.onBeforeCompile=s=>{s.vertexShader='varying vec2 pt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npt=position.xz;');s.fragmentShader='varying vec2 pt;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.-smoothstep(.6,3.8,length(pt));\n#include <opaque_fragment>')}
scene.add(grid)
const sc=document.createElement('canvas');sc.width=sc.height=128;const ctx=sc.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#000a');grad.addColorStop(.36,'#0006');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}));scene.add(shadow);shadow.rotation.x=-Math.PI/2
let model,active,mode=0,height=2,width=1,depth=1,waiting=new Map()
function decode(s,C){let bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(bytes.buffer)}
function loadAsset(k,data){waiting.get(k)?.(data);waiting.delete(k)}
function request(k){return new Promise((res,rej)=>{const script=document.createElement('script');waiting.set(k,res);script.src='data/'+k+'.js?v=8';script.onload=()=>script.remove();script.onerror=()=>{waiting.delete(k);script.remove();rej(Error('Нет файла модели'))};document.head.appendChild(script)})}
function release(o){if(!o)return;scene.remove(o);o.traverse(m=>{if(m.isMesh){m.geometry.dispose();for(let mt of m.material){mt.userData.tex?.dispose();mt.dispose()}}})}
function styleModel(){model?.traverse(m=>{if(!m.isMesh)return;for(let mt of m.material){mt.map=mode===0?mt.userData.tex:null;mt.color.set(mode===2?0xff975e:mt.map?0xffffff:0xc3cad6);mt.wireframe=mode===2;mt.needsUpdate=true}})}
function fit(){ctrl.reset();const a=camera.aspect,d=Math.max(height,width/Math.max(.3,a))*.5/Math.tan(camera.fov*Math.PI/360)*(innerWidth<=680?Math.max(1.54,canvas.clientHeight/Math.max(canvas.clientHeight*.48,canvas.clientHeight-285)):canvas.clientHeight<800?1.51:1.36)+depth*.35;camera.position.set(.12*d,.09*d,d);ctrl.target.set(0,0,0);ctrl.maxDistance=d*4;ctrl.update()}
async function show(x){
 active=x;release(model);model=null;grid.position.y=shadow.position.y=-1
 if(!x.t)return
 const [meshes,maps]=await request(x.k);if(active!==x)return;
 const textures={}
 await Promise.all(Object.entries(maps).map(async([a,s])=>{if(!s)return;let i=new Image();i.src='data:image/webp;base64,'+s;await i.decode();let t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;textures[a]=t}))
 if(active!==x)return;
 model=new T.Group()
 for(const [p,n,uv,parts] of meshes){
 const g=new T.BufferGeometry(),attr=(s,l)=>new T.BufferAttribute(decode(s,Float32Array),l)
 g.setAttribute('position',attr(p,3));g.setAttribute('uv',attr(uv,2));g.setAttribute('normal',attr(n,3));
 let ids=[],mt=[]
 for(let [code,name,col] of parts){let idx=decode(code,Uint16Array);g.addGroup(ids.length,idx.length,mt.length);for(let j of idx)ids.push(j)
 let mat=new T.MeshStandardMaterial({roughness:.78,metalness:.015,side:T.DoubleSide,alphaTest:.38});mat.userData.tex=textures[name]||null;mt.push(mat)}
 g.setIndex(ids);if(g.attributes.normal.array.slice(0,90).every(v=>v===0))g.computeVertexNormals();model.add(new T.Mesh(g,mt))
 }
 let box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3()),factor=2/Math.max(...size.toArray());model.scale.setScalar(factor);model.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-factor)
 width=size.x*factor;height=size.y*factor;depth=size.z*factor;grid.position.y=-height/2-.006;shadow.position.y=grid.position.y+.003;shadow.scale.set(x.c===2?width*1.35:1.35,.68+depth*.55,1)
 scene.add(model);styleModel();fit()
}
