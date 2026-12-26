const $=s=>document.querySelector(s), system=matchMedia('(prefers-color-scheme: dark)')
const modes=Array.from(document.querySelectorAll('[data-theme]'))
let current='auto'
function paint(value){
 current=modes.some(b=>b.dataset.theme===value)?value:'auto'
 document.documentElement.toggleAttribute('data-dark',current==='dark'||current==='auto'&&system.matches)
 modes.forEach(b=>b.setAttribute('aria-pressed',String(current===b.dataset.theme)))
}
modes.forEach(b=>b.onclick=()=>{paint(b.dataset.theme);try{localStorage.setItem('theme',current)}catch{}})
system.onchange=()=>paint(current)
window.addEventListener('storage',e=>{if(e.key==='theme')paint(e.newValue)})
try{paint(localStorage.getItem('theme'))}catch{paint('auto')}
const items={
ZonesShort:['Часы','Сверяй время в разных городах перед созвоном.'],
Weather:['Погода','Смотри прогноз на неделю или по часам.'],
Focus:['Таймер','Поставь 25 минут на работу, перетянув точку на кольце.'],
Calendar1:['Календарь','Проверь, на какой день приходится встреча.'],
Notes:['Заметки','Собери текст и чек-лист в одной заметке.'],
Habits:['Привычки','Отмечай выполнение по дням недели.'],
Games:['Игры'],Tasks:['Задачи'],Weather1:['Погода'],Clock:['Часы'],Zones:['Часовые пояса']}
const layouts=[
[['ZonesShort',21,5],['Calendar1',21,29],['Weather',23,5,1],['Games',29,65,1]],
[['Focus',23,5],['Clock',20,5,1],['Tasks',25,32,1]],
[['Calendar1',20,5],['Habits',26,38],['Tasks',26,5,1],['Weather1',21,45,1]]]
const dialog=$('dialog')
function zoom(img){$('dialog img').src=img.src;$('dialog img').alt=img.alt;dialog.showModal()}
dialog.onclick=()=>dialog.close()
function shot(name){const img=new Image();img.src='assets/'+name+'.png';img.alt=items[name][0];return img}
function choose(parent,n){document.querySelectorAll(parent+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
const mobile=matchMedia('(max-width:600px)')
let view=0
function draw(n){view=n;choose('#views',n);$('#layout').replaceChildren()
layouts[n].forEach(([name,w,y,right])=>{if(!w)return
const b=document.createElement('button'),img=shot(name);b.className='tile';b.append(img);b.style[right?'right':'left']='2.6%';b.style.top=y+'%';b.style.width=w*(mobile.matches?1.49:1)+'%';b.onclick=()=>zoom(img);$('#layout').append(b)})}
document.querySelectorAll('#views button').forEach((b,i)=>b.onclick=()=>draw(i))
mobile.onchange=()=>draw(view);draw(0)
Object.entries(items).slice(0,6).forEach(([name,[title,desc]])=>{let b=document.createElement('button'),img=shot(name);b.innerHTML='<div></div><strong>'+title+'</strong>'+desc;b.firstChild.append(img);img.alt='';img.loading='lazy';b.onclick=()=>{img.alt=title;zoom(img);img.alt=''};$('.grid').append(b)})
;[['appearance122','Оформление','Выбери фон группы и проверь результат в предпросмотре.'],['Catalog','Каталог виджетов','Выбери виджет для рабочего стола из общего списка.'],['Sidebar','Размеры','Подбери ширину и высоту виджета для своей раскладки.']].forEach(([name,title,desc],i)=>{let b=document.createElement('button');b.innerHTML='<strong>'+title+'</strong>'+desc;b.onclick=()=>{choose('#options',i);$('.screen img').src='assets/'+name+'.png';$('.screen img').alt=title};$('#options').append(b)})
choose('#options',0);$('.screen').onclick=()=>zoom($('.screen img'))

$('#try').onclick=()=>{
const open=$('.hero').classList.toggle('wide')
$('#try').textContent=open?'Свернуть демо':'Попробовать демо'
draw(open?1:0)
$(open?'#demo':'header').scrollIntoView({block:'center'})
}
async function latest(){
const res=await fetch('https://api.github.com/repos/nefiodov1557/NefDesk/releases/latest',{cache:'no-store',credentials:'omit'})
if(!res.ok)throw Error()
const release=await res.json()
const a=release.assets.find(a=>/^NefDesk-(?:\d+\.\d+\.\d+-)?Setup-x64\.exe$/i.test(a.name)&&a.state==='uploaded'&&a.size>0&&a.browser_download_url==='https://github.com/nefiodov1557/NefDesk/releases/download/'+release.tag_name+'/'+a.name)
if(!a||!/^v?\d+\.\d+\.\d+$/.test(release.tag_name))throw Error()
$('#version').textContent='NefDesk '+release.tag_name.replace(/^v/,'')
$('#size').textContent=(a.size/1048576).toLocaleString('ru-RU',{maximumFractionDigits:1})+' МБ'
document.querySelectorAll('.download').forEach(link=>link.href=a.browser_download_url)
}
const ready=latest().catch(()=>{$('.badge').lastChild.textContent='Резервная ссылка'})
document.querySelectorAll('.download').forEach(link=>link.onclick=async e=>{
if(e.ctrlKey||e.metaKey||e.shiftKey)return
e.preventDefault()
await Promise.race([ready,new Promise(resolve=>setTimeout(resolve,3000))])
location.assign(link.href)
})

