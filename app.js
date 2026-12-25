const $=id=>document.getElementById(id),paths={

download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',close:'M6 6l12 12M6 18L18 6',menu:'M3 5h18M3 12h18M3 19h18',search:'M17 17l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',

heart:'M12 21 3.9 13C-2 6 6 0 12 6.5 18 0 26 6 20.1 13Z',down:'m6 9 6 6 6-6',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',

full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',focus:'M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',

rotate:'M8 8C-1 10 0 17 12 17s13-7 4-9M9 14l3 3-3 3M12 4v7',grid:'M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18',

sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',

cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',ball:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 11q1-4 5-4',mesh:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M3 17l9-5V2m0 10 9 5',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.2',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',tri:'M12 3 2 21h20ZM7 12h10l-5 9Z',file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 13h6M9 17h4'}

function icon(n){return '<svg aria-hidden="true" class="'+(n==='search'?'lens':n)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[n]+'"/></svg>'}

document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);if(el.title)el.setAttribute('aria-label',el.title)})

const stage=$('stage'),list=$('list'),q=$('q'),filter=$('filter'),fmt=n=>n.toLocaleString('ru-RU'),cats=['Скин Барвихи','Кастомный скин','Аксессуар','Реконструкция']

const missingMaps={"1014": ["1", "2", "3", "4"], "1016": ["body", "eyeycg", "hat2", "headycg", "mthycg"], "1019": ["em1100", "em1101", "em1102", "em1103"], "1020": ["em5100", "em5101", "em5102", "em5103", "em5104"], "1021": ["em1500", "em1501"]}

const names={474:'Охранник в красном',473:'Фронтмен',472:'Кукла',471:'Игрок 001',448:'Бэтмен',449:'Чаки',457:'Джокер',458:'Марат',459:'Рик',451:'Си-Джей',452:'Си-Джей 2',456:'Шут',478:'Томми Версетти',443:'Водолаз',447:'Ветеран',464:'Фермер',465:'Полицейская',466:'Хабиб',468:'Ниндзя',463:'Ведьма',470:'Рабочий',441:'Девушка в противогазе',442:'Человек в маске',440:'Чёрно-белый',450:'Чушпан',439:'Незнакомец',5:'Рюкзак',15:'Тыква',16:'Маска Билли',17:'Маска охранника',6:'Сигарета'}

const serviceGroups=[
 {slug:'police',title:'Полиция',size:'5',keywords:'полиция полиции полицейский полицейские ппс мвд police коп',rows:{
  66:'Сотрудник полиции',67:'Инспектор ДПС',68:'ДПС в синей форме',69:'Генерал полиции',70:'ОМОН',71:'Следователь',103:'Полицейская',255:'ДПС в жилете',268:'Полицейский'}},
 {slug:'fsb',title:'ФСБ',size:'2,8',keywords:'фсб fsb федеральная служба безопасности агент',rows:{
  93:'Агент · текстуры ФСБ',99:'Офицер ФСБ',100:'Сотрудница ФСБ',101:'ФСБ в бронежилете',102:'Спецназ ФСБ',264:'Боец ФСБ',265:'Офицер ФСБ · женский'}}
]
for(const [j,service] of serviceGroups.entries()){
 for(const x of items){
  if(!service.rows[x.id]||!(x.c===3||x.c===0&&x.id===103))continue
  x.service=j+5
  x.keywords=service.keywords+([67,68,255].includes(x.id)?' дпс гибдд гаи dps':'')+([70,102,264].includes(x.id)?' спецназ':'')
  names[x.k]=service.rows[x.id]
 }
}
const first=[474,448,457,458,441,449,459,451,456,473,465,466,478,463,468,443,15,16,17,5]

items.sort((a,b)=>(first.includes(a.k)?first.indexOf(a.k):999)-(first.includes(b.k)?first.indexOf(b.k):999))

const label=x=>names[x.k]||(x.c===3?x.n.slice(0,-6):x.n),group=x=>x.c===3?'Реконструкция · ID '+x.id:x.c===2?'Аксессуар':x.c===0?'Барвиха · ID '+x.id:'Кастомный скин'

const reconstructionsById=new Map(items.filter(item=>item.c===3).map(item=>[item.id,item]))
const replacementKeys=new Map()
for(const item of items){
 if(item.c!==0||item.t)continue
 const replacement=reconstructionsById.get(item.id)
 if(replacement)replacementKeys.set(item.k,replacement.k)
}

let fav=new Set(),cat=0,results=[],chosen=null

try{fav=new Set(JSON.parse(localStorage.getItem('brv_fav')||'[]').map(key=>replacementKeys.get(key)??key))}catch{}

function segment(id,i){[...$(id).children].forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})}

function browse(t){document.body.classList.toggle('browse',t)}

$('open').onclick=()=>browse(true);$('close').onclick=()=>browse(false)

stage.addEventListener('pointerdown',()=>browse(false))

function refresh(keep=false){

 filter.options[7].textContent=['Основная подборка','Скины с текстурами','Аксессуары в 3D','Основная подборка','Реконструкции','Полиция','ФСБ'][cat]

 let s=q.value.trim().toLowerCase().replace(/\.dff$/,'')

 const matches=x=>{
  if(!s)return true
  if(/^#?[0-9]+$/.test(s)&&x.id!=null)return x.id===Number(s.replace('#',''))
  const text=[label(x),x.n,group(x),x.base,x.keywords,...(x.used||[])].join(' ').toLowerCase()
  return s.split(/\s+/).every(word=>text.includes(word))
 }
 results=items.filter(x=>{
  if(replacementKeys.has(x.k)||!matches(x))return false
  if(cat>=5)return x.service===cat
  if(cat===4)return x.c===3
  if(cat===3&&!fav.has(x.k))return false
  if(cat===2&&x.c!==2||cat===1&&x.c===2)return false
  return [!!x.t,x.c===0&&x.t,!!x.tex,x.t&&!x.tex,true,!x.t,!!x.png,!!x.t&&(x.c===2||!!x.tex)][filter.selectedIndex]
 })
 if(cat>=5){
  const preferred=cat===5?[66,67,70,103]:[102,99,264,100,101,265,93]
  const rank=x=>preferred.includes(x.id)?preferred.indexOf(x.id):x.id+10
  results.sort((a,b)=>rank(a)-rank(b))
 }

 $('count').textContent=fmt(results.length)

 list.replaceChildren()

 for(const x of results){

 let b=document.createElement('button');b.className='row';b.id='k'+x.k;b.title=x.n+'.dff'

 b.innerHTML='<span class="thumb '+(x.c!==2?'skin':'')+'">'+(x.t?'<img loading="lazy" alt="" src="thumbs/'+x.k+'.webp?v=10">':icon('file'))+'</span><span class="txt"><b></b><small></small></span>'+(fav.has(x.k)?icon('heart'):x.t?icon('right'):'')

 b.querySelector('b').textContent=label(x);b.querySelector('small').textContent=x.t?group(x)+(!x.tex?' · Без текстур':''):x.stub?'Заготовка':'Нет 3D · '+group(x)

 b.onclick=()=>{choose(x);browse(false)};list.append(b)}

 if(!results.length)list.innerHTML='<div class="empty">'+(cat===3?'В избранном нет подходящих моделей':'Ничего не найдено')+'</div>'

 if(!keep)list.scrollTop=0

 choose(results.includes(chosen)?chosen:results[0])

}

function message(head='',txt=''){$('msg').hidden=!head;$('msg').innerHTML='<b>'+head+'</b>'+txt}

async function choose(x){

 if(chosen)$('k'+chosen.k)?.classList.remove('on')

 $('png').disabled=!x?.png

 $('png').title=x?.png?'Скачать текстуры в ZIP · '+x.png.join(', '):'Отдельные текстуры не найдены'



 let same=x===chosen;chosen=x;$('dff').disabled=!x;$('glb').disabled=!x?.t||!same||!model||active!==x

 if(x){let el=$('k'+x.k);el?.classList.add('on');el?.scrollIntoView({block:'nearest'})}

 $('name').textContent=x?label(x):'Нет моделей'

 $('tag').textContent=x?cats[x.c]+(x.id!=null?' • ID '+x.id:''):'Каталог'

 $('dff').title=x?.c===3?'Скачать реконструкцию DFF':'Скачать исходный файл DFF'

 $('filename').textContent=x?.c===3?'Основа SA-MP · '+x.base:x?x.n+'.dff'+(x.png?' · '+x.png.length+' PNG'+(x.matched?' по имени':x.approx?' по подбору':''):x.t?' · Без текстур':''):''

 $('stats').innerHTML=x?.t?icon('tri')+fmt(x.t)+' треуг.':''

 $('pos').textContent=results.indexOf(x)+1+' / '+results.length

 $('like').classList.toggle('on',!!x&&fav.has(x.k));$('like').disabled=!x

 $('prev').disabled=$('next').disabled=results.length<2

 for(let button of document.querySelectorAll('#modes button,.dock button:not(#light)'))button.disabled=!x?.t

 $('modes').firstElementChild.lastChild.textContent=x?.c===3?'Текстура':x?.t&&!x.tex?'Модель':x?.approx?'Подбор':'Оригинал'

 if(same)return;$('glb').disabled=true

 if(!x?.t){active=null;release(model);model=null;grid.visible=shadow.visible=false

 message(!x?'Нет совпадений':x.stub?'Заготовка персонажа':'Нет 3D-просмотра',!x?'Измените запрос или фильтр.':x.stub?'В этом файле только два треугольника.':'Формат файла не поддерживается. Для просмотра нужен стандартный RenderWare DFF.');return}

 message('Загрузка…');grid.visible=$('grid').classList.contains('on');shadow.visible=true

 try{await show(x);if(x===chosen){message();$('glb').disabled=false}}catch(e){if(x===chosen)message('Не удалось открыть модель','Проверьте, что папка data находится рядом с index.html.');console.error(e)}

}

function move(d){if(results.length)choose(results[(results.indexOf(chosen)+d+results.length)%results.length])}

$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1)

$('like').onclick=()=>{let k=chosen.k;if(fav.has(k))fav.delete(k);else fav.add(k);try{localStorage.setItem('brv_fav',JSON.stringify([...fav]))}catch{}refresh(true)}

q.oninput=filter.onchange=()=>refresh()

const recCount=items.filter(x=>x.c===3).length

$('recCount').textContent=fmt(recCount)

const packs=[...document.querySelectorAll('.pack')].map(a=>({a,text:a.querySelector('span').innerHTML,file:a.download}))

const sectionHashes=['','','','','#recon','#police','#fsb']
function linkedCategory(){return Math.max(0,sectionHashes.indexOf(location.hash))}
function category(i){
 const rec=i===4,service=serviceGroups[i-5]
 if(i>=4||cat>=4)filter.selectedIndex=7
 if(cat!==i&&(i>=4||cat>=4))q.value=''
 cat=i
 segment('cats',i)
 for(const [j,key] of ['rebuild','police','fsb'].entries()){
  const selected=i===4+j
  $(key).classList.toggle('on',selected)
  $(key).setAttribute('aria-pressed',String(selected))
  document.body.classList.toggle(j===0?'recon':key,selected)
 }
 filter.parentElement.hidden=i>=4
 $('approxNote').hidden=i<4
 $('approxNote').textContent=i===5?'1 оригинал и 8 реконструкций':i===6?'7 реконструкций':'На моделях SA-MP'
 for(const {a,text,file} of packs){
  a.download=service?'Barvikha-'+service.slug+'.zip':rec?'Barvikha-reconstructions.zip':file
  a.setAttribute('href',a.download+(i>=4?'?v=10':''))
  const heading=service?service.title+' · скачать '+Object.keys(service.rows).length+' скинов':'Скачать '+recCount+' реконструкций'
  a.querySelector('span').innerHTML=i>=4?heading+'<small>ZIP · '+(service?service.size:'88,8')+' МБ · DFF, PNG, GLB</small>':text
 }
 if(i===2&&filter.selectedIndex===1)filter.selectedIndex=0
 if(location.hash!==sectionHashes[i])history.replaceState(null,'',location.pathname+location.search+sectionHashes[i])
 refresh()
}
$('rebuild').onclick=()=>category(4)
$('police').onclick=()=>category(5)
$('fsb').onclick=()=>category(6)
;[...$('cats').children].forEach((b,i)=>b.onclick=()=>category(i))
window.addEventListener('hashchange',()=>category(linkedCategory()))
;[...$('modes').children].forEach((b,i)=>b.onclick=()=>{segment('modes',i);mode=i;styleModel()})

function zoom(d){const v=camera.position.clone().sub(ctrl.target);camera.position.copy(ctrl.target).addScaledVector(v,d);ctrl.update()}

$('plus').onclick=()=>zoom(.8);$('minus').onclick=()=>zoom(1.25)

$('rotate').onclick=()=>ctrl.autoRotate=$('rotate').classList.toggle('on')

$('reset').onclick=()=>{ctrl.autoRotate=false;$('rotate').classList.remove('on');fit()}

$('grid').onclick=()=>grid.visible=$('grid').classList.toggle('on')

$('light').onclick=()=>{stage.classList.toggle('light');$('light').classList.toggle('on')}

$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await stage.requestFullscreen()}catch{stage.classList.toggle('expanded')}}

$('info').onclick=()=>{let x=chosen;$('meta').textContent=x?[x.n+'.dff',x.c===3?'Основа SA-MP · '+x.base+'.dff':x.src+'.img',x.t?fmt(x.v)+' вершин · '+fmt(x.t)+' треугольников':'Без просмотра',x.png?'Текстуры PNG · '+x.png.join(', '):missingMaps[x.k]?'Нет текстур · '+missingMaps[x.k].join(', '):'Отдельных PNG нет',x.c===3?'Текстуры Барвихи · '+x.used.join(', ')+'\n'+(['aligned','refined'].includes(x.faceFit)?'Лицо совмещено по глазам, носу и рту. ':x.faceFit==='mask'?'Использована текстура маски. ':'Лицо базовой модели. ')+'Приблизительное совпадение. Возможны смещения и швы.':x.matched&&x.png?'Совпадение по имени файла. Текстура не проверена на модели.':!x.t?'':x.approx?'Текстура подобрана визуально и может отличаться от игровой.':!x.tex?'Без текстур. Показан нейтральный материал.':x.tex<x.total?'Текстуры найдены для части материалов.':'Игровые текстуры'].join('\n'):'Нет выбранной модели';$('details').showModal()}

$('done').onclick=()=>$('details').close()

document.addEventListener('keydown',e=>{

 if($('details').open||e.metaKey||e.ctrlKey||e.altKey)return

 if(e.key==='Escape'){browse(false);q.blur();return}

 if(e.target===q)return

 if(e.key==='/'){e.preventDefault();if(innerWidth<=1010)browse(true);q.focus();return}

 let key={ArrowLeft:'prev',ArrowRight:'next',Space:'rotate',KeyR:'reset',KeyF:'full',KeyG:'grid',Equal:'plus',Minus:'minus'}[e.code]

 if(key){e.preventDefault();$(key).click()}

})

function resize(){let w=stage.clientWidth,h=stage.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(model)fit()}

new ResizeObserver(resize).observe(stage);resize();category(linkedCategory())

let dirty=true;ctrl.addEventListener('change',()=>dirty=true)

let last=''

function frame(){requestAnimationFrame(frame);ctrl.update();let state=[model?.uuid,mode,grid.visible,stage.clientWidth,stage.clientHeight].join();if(dirty||state!==last){renderer.render(scene,camera);last=state;dirty=false}}

frame()

let toastTimer

function toast(text){clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=text;toastTimer=setTimeout(()=>$('toast').hidden=true,2200)}

function saveFile(data,name,type='application/octet-stream'){

 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}))

 a.href=url;a.download=name;document.body.append(a);a.click();a.remove()

 setTimeout(()=>URL.revokeObjectURL(url),45000);toast('Загрузка · '+name)

}

function originalFile(k,s){const x=items.find(m=>m.k===k);if(x)saveFile(decode(s,Uint8Array),x.n+'.dff')}

function downloadDff(x){

 if(!x)return

 let script=document.createElement('script')

 script.src='original/'+x.k+'.js?v=10';script.onload=()=>script.remove()

 script.onerror=()=>{script.remove();toast('Не удалось прочитать исходный файл')}

 document.head.append(script)

}

$('dff').onclick=()=>downloadDff(chosen)

function textureFile(k,s){

 const x=items.find(i=>i.k===k)

 if(x?.png)saveFile(decode(s,Uint8Array),x.n+(x.matched?'_by_name':x.approx?'_approx':'')+'_textures.zip','application/zip')

}

$('png').onclick=()=>{

 if(!chosen?.png)return

 const script=document.createElement('script')

 script.src='textures/'+chosen.k+'.js?v=10';script.onload=()=>script.remove()

 script.onerror=()=>{script.remove();toast('Не удалось открыть архив текстур')}

 document.head.append(script)

}

$('glb').onclick=async()=>{

 if(!model||!chosen)return

 const x=chosen,copy=new T.Group();copy.name=x.n

 for(let m of model.children){

 let mats=m.material.map(mt=>new T.MeshStandardMaterial({map:mt.userData.tex,color:mt.userData.tex?0xffffff:0xc3cad6,side:T.DoubleSide,alphaTest:.38,roughness:.78}))

 const mesh=new T.Mesh(m.geometry,mats);mesh.name=x.n;copy.add(mesh)

 }

 if(x.c===3){
  copy.updateMatrixWorld(true)
  copy.position.y=-new T.Box3().setFromObject(copy).min.y
 }else{
  copy.position.copy(model.position).divideScalar(model.scale.x)
 }

 try{const glb=await new GLTFExporter().parseAsync(copy,{binary:true});saveFile(glb,x.n+'.glb','model/gltf-binary')}

 catch(e){console.error(e);toast('Не удалось сохранить GLB')}

 finally{copy.children.forEach(m=>m.material.forEach(mt=>mt.dispose()))}

}
