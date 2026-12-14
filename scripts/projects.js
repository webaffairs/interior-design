(() => {
'use strict';
const config=window.AARAV_CONFIG||{}, projects=(Array.isArray(config.projects)?config.projects:[]).filter(p=>p&&typeof p.caption==='string'&&p.caption.trim()&&typeof p.category==='string'&&p.category.trim()&&typeof p.image==='string'&&/^assets\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(p.image)&&!p.image.includes('..'));
if(!projects.length)return;
const $=(s,r=document)=>r.querySelector(s), make=(tag,cl,text)=>{const x=document.createElement(tag);if(cl)x.className=cl;if(text!==undefined)x.textContent=text;return x;};
const photo=(src,caption)=>{const im=make('img');im.src=src;im.alt=caption;im.decoding='async';return im;};
const ask=(text='Ask about a room like this')=>{const b=make('button','button primary wa',text);b.type='button';b.dataset.message='Hi Aarav Home Interiors, I saw your work and would like to talk about a similar room.';return b;};
if(document.body.dataset.page==='index'){
 const scene=$('#rooms');if(scene){$('h2',scene).textContent='Recent work.';$('.mono',scene).remove();$('.lead',scene).remove();const collage=$('.room-collage',scene);collage.replaceChildren();projects.slice(0,4).forEach(p=>{const a=make('a','paper collage-item');a.href='portfolio.html';a.append(photo(p.image,p.caption),make('span','mono',p.caption));collage.append(a);});const a=make('a','text-link','See all our work ↗');a.href='portfolio.html';scene.append(a);}
}
if(document.body.dataset.page!=='portfolio')return;
const gallery=$('#gallery'),example=$('#gallery-example');if(!gallery||!example)return;
const lead=projects.find(p=>p.lead===true)||projects[0];gallery.className='scene dark project-lead';gallery.replaceChildren();const copy=make('div','project-lead-copy');copy.append(make('h1','',lead.caption),make('p','mono',[lead.category,lead.location].filter(Boolean).join(' · ')),ask());gallery.append(copy,photo(lead.image,lead.caption));example.className='scene project-collection';example.replaceChildren();
const filter=make('div','project-filters'), count=make('p','mono'),wall=make('div','project-wall'),cats=['All',...new Set(projects.map(p=>p.category))];
filter.setAttribute('aria-label','Filter projects');example.append(filter,count,wall);
const dialog=make('dialog','project-room dark');dialog.setAttribute('aria-label','Project room');document.body.append(dialog);
let current=0,selected=projects,startY=0;
function show(index){current=(index+selected.length)%selected.length;const p=selected[current];dialog.replaceChildren();const figure=make('div','project-room-photo'),info=make('div','project-room-info'),main=photo(p.image,p.caption);figure.append(main);const strip=make('div','project-strip');[p.image,...(p.photos||[]).filter(src=>typeof src==='string'&&/^assets\/[a-zA-Z0-9_./-]+\.(jpg|jpeg|png|webp|avif)$/i.test(src)&&!src.includes('..'))].forEach(src=>{const b=make('button');b.type='button';b.setAttribute('aria-label','View project photo');b.append(photo(src,p.caption));b.onclick=()=>main.src=src;strip.append(b);});figure.append(strip);info.append(make('h2','',p.caption),make('p','mono',[p.category,p.location].filter(Boolean).join(' · ')));if(p.description)info.append(make('p','',p.description));info.append(ask());const nav=make('div','buttons');[['← Previous',()=>show(current-1)],['Next →',()=>show(current+1)],['Close',()=>dialog.close()]].forEach(([t,fn])=>{const b=make('button','button secondary',t);b.type='button';b.onclick=fn;nav.append(b);});info.append(nav);dialog.append(figure,info);if(!dialog.open)dialog.showModal();}
function render(cat){selected=projects.filter(p=>cat==='All'||p.category===cat);wall.replaceChildren();count.textContent=selected.length+' project'+(selected.length===1?'':'s');selected.forEach((p,i)=>{const b=make('button','project-tile');b.type='button';b.dataset.cursor='View';b.append(photo(p.image,p.caption),make('span','mono',p.caption));b.onclick=()=>show(i);wall.append(b);});[...filter.children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===cat)));}
cats.forEach(cat=>{const b=make('button','tile mono',cat);b.type='button';b.onclick=()=>render(cat);filter.append(b);});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});
dialog.addEventListener('touchstart',e=>startY=e.touches[0].clientY,{passive:true});dialog.addEventListener('touchend',e=>{if(e.changedTouches[0].clientY-startY>100)dialog.close();},{passive:true});
render('All');
})();
