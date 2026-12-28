import React, { useEffect, useRef, useState } from 'react';

import projects from './projects.json';

const TELEGRAM='https://t.me/HlayliWork';
const list=value=>Array.isArray(value)?value:[];
const string=value=>typeof value==='string'?value:'';

function safeUrl(value, asset=false) {
  if (!value || typeof value !== 'string') return null;
  try {
    const url=new URL(value,location.origin);
    if(url.username || url.password) return null;
    if(asset) return url.origin===location.origin && /^\/media\/[\w.-]+$/.test(url.pathname)?url.href:null;
    return /^https?:$/.test(url.protocol)?url.href:null;
  } catch {return null;}
}
const names={lavender:'Фиолетовая',rose:'Розовая'};
function ThemeSwitch(){
 const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme==='rose'?'rose':'lavender');
 const next=theme==='rose'?'lavender':'rose';
 function toggle(){
   document.documentElement.dataset.theme=next;
   setTheme(next);
   try{localStorage.setItem('hly-portfolio-theme',next);}catch{/* The switch still works for this visit. */}
 }
 return <button className="theme-toggle" type="button" onClick={toggle} aria-label={'Тема: '+names[theme]+'. Включить: '+names[next]}>
  <span className="theme-swatch" aria-hidden="true"/>Тема: {names[theme]}
 </button>;
}
function Header() {
 return <><a className="skip" href="#main">К содержимому</a><header className="wrap nav">
   <a className="brand" href="./" aria-label="Hly, главная"><span>Hly<span className="accent">.</span></span></a>
   <nav className="navlinks" aria-label="Разделы"><a href="#about">Обо мне</a><a href="#work">Проекты</a><a href="#services">Услуги</a><a href="#contact">Контакты</a></nav>
   <div className="header-actions"><ThemeSwitch/><a className="header-contact" href={TELEGRAM} target="_blank" rel="noopener noreferrer"><Glyph kind="telegram"/> Telegram</a></div>
 </header></>;
}
function Footer(){return <footer className="wrap footer"><a className="brand foot-brand" href="./" aria-label="Hly, главная"><span>Hly<span className="accent">.</span></span></a><span>Веб-разработка / Портфолио</span></footer>;}

function Glyph({kind}) {
 const colors={react:'var(--tone-glyph-react, #b1b2df)',html:'#d18d79',css:'#92a9d8',js:'#dccb84',node:'#9bb995',telegram:'#9cbcd9',bot:'#9cbcd9',site:'var(--tone-glyph-site, #aaa0df)',host:'#b8baac',mail:'var(--tone-glyph-mail, #b5a6e8)'};
 const c=colors[kind]||'var(--tone-glyph-default, #b8b0d8)';
 return <svg viewBox="0 0 24 24" className="glyph" shapeRendering="crispEdges" aria-hidden="true">
   {kind==='react'?<>
     <path d="M7 2h5v2h4v3h3v5h-2v5h-3v3H9v-2H5v-4H3V9h2V5h2z" fill="none" stroke={c} strokeWidth="1.5" transform="rotate(45 11 11)"/>
     <path d="M7 2h5v2h4v3h3v5h-2v5h-3v3H9v-2H5v-4H3V9h2V5h2z" fill="none" stroke={c} strokeWidth="1.5" transform="rotate(-45 11 11)"/><rect x="9" y="9" width="4" height="4" fill="var(--tone-glyph-react-core, #dedbf0)"/>
   </>:kind==='html'||kind==='css'?<>
     <path d="M3 2h18v12h-2v5h-3v2H8v-2H5v-5H3z" fill={c}/><path d="M12 2h9v12h-2v5h-3v2h-4z" fill="#111116" opacity=".18"/>
     {kind==='html'?<path d="M7 5h11v3H10v2h7v6h-2v2H9v-2H7v-3h3v2h4v-2H7z" fill="#17171c"/>:<path d="M7 5h11v3h-3v2h3v6h-2v2H9v-2H7v-3h3v2h5v-3H9v-2h3V8H7z" fill="#17171c"/>}
   </>:kind==='js'?<>
     <path d="M2 2h20v20H2z" fill={c}/><path d="M10 8v10H7v-2H5v-2h3V8z M13 8h6v2h-4v2h4v6h-6v-2h4v-2h-4z" fill="#252329"/>
   </>:kind==='node'?<>
     <path d="M9 2h6v2h4v2h2v12h-2v2h-4v2H9v-2H5v-2H3V6h2V4h4z" fill="none" stroke={c} strokeWidth="2"/><path d="M7 8h3v3h2v3h2V8h3v9h-3v-3h-2v-3h-2v6H7z" fill={c}/>
   </>:kind==='telegram'?<>
     <path d="m2 10 20-7-4 18-7-6-4 4 1-7z" fill={c} shapeRendering="geometricPrecision"/><path d="m8 12 10-6-7 9-4 4z" fill="#48556b" shapeRendering="geometricPrecision"/>
   </>:kind==='bot'?<>
     <path d="M11 2h2v4h6v2h2v11h-2v2H5v-2H3V8h2V6h6z" fill="none" stroke={c} strokeWidth="2"/><path d="M7 11h3v3H7zM14 11h3v3h-3zM9 17h6v2H9z" fill={c}/>
   </>:kind==='host'?<>
     <path d="M2 4h20v6H2zM2 14h20v6H2z" fill="none" stroke={c} strokeWidth="2"/><path d="M6 6h2v2H6zM6 16h2v2H6zM12 6h7v2h-7zM12 16h7v2h-7z" fill={c}/>
   </>:<>
     <path d="M2 4h20v16H2z" fill="none" stroke={c} strokeWidth="2"/><path d="M3 8h18M5 6h2m2 0h2m-2 6-3 3 3 3m6-6 3 3-3 3m-4 1 2-8" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="square" shapeRendering="geometricPrecision"/>
   </>}
 </svg>;
}
const SKILL_COLUMNS=[
 [['html','HTML'],['css','CSS']],
 [['react','React'],['js','JavaScript'],['node','Node.js']],
 [['bot','Telegram-боты'],['host','Хостинг']],
];
function About() {
 return <section id="about" className="about section">
  <div className="section-line"><span className="section-marker"><span aria-hidden="true" className="marker-dot"/> Обо мне</span><span className="micro section-note">Hly / web</span></div>
  <div className="about-layout">
   <div className="about-copy"><h1>Привет, я <span className="accent">Hly.</span></h1>
    <div className="intro-row"><div className="portrait cut-panel">
     <div className="portrait-top"><span>Hly</span><span className="pixel-controls" aria-hidden="true"><i/><i/><i/></span></div>
     <div className="portrait-img"><img src="./avatar.webp?v=4ea0f7fd13a6" alt="Персонаж Hly за компьютером" width="512" height="512" fetchPriority="high"/></div>
     <div className="portrait-footer"><span>Веб-разработчик</span></div>
    </div><p className="lead">Делаю сайты, веб-приложения и Telegram-ботов.</p></div>
    <p className="intro">Люблю превращать идею в понятный интерфейс, в котором приятно работать. Могу собрать небольшой проект с нуля, доработать существующий или помочь с его запуском.</p>
    <div className="about-actions"><a className="primary" href="#work">Посмотреть проекты</a><a className="text-link" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Написать мне</a></div>
   </div>
   <div className="skills cut-panel"><div className="skills-title"><h2>Мой инструментарий</h2><span>Технологии и задачи, с которыми работаю</span></div><div className="skills-composition">{SKILL_COLUMNS.map((column,index)=><ul key={index} className="skill-column">{column.map(([kind,name])=><li key={kind}><div className="skill-icon"><Glyph kind={kind}/></div><span>{name}</span></li>)}</ul>)}</div></div>
  </div>
 </section>;
}
function FileIcon({kind}) {
 const set=kind==='nit'?['#7aafa9','#426d6b','#b1e0d9','#477d76','#213c3c']:kind==='chess'?['#c9b99a','#8c795f','#f4e1bf','#584b42','#2c282b']:kind==='svod'?['var(--tone-svod-paper, #9d9ac3)','var(--tone-svod-edge, #555572)','var(--tone-svod-highlight, #d9d3ed)','var(--tone-svod-fold, #56536d)','var(--tone-svod-ink, #272634)']:['var(--tone-file-paper, #aeb2c2)','var(--tone-file-edge, #5d6277)','var(--tone-file-highlight, #dce0e9)','var(--tone-file-fold, #555969)','var(--tone-file-ink, #272a33)'];
 const [paper,edge,highlight,fold,ink]=set;
 return <svg className="file-icon" viewBox="0 0 48 48" shapeRendering="crispEdges" aria-hidden="true">
  <path d="M10 4h21v3h3v3h3v3h3v31h-2v2H10v-2H8V6h2z" fill="#09090c" opacity=".75" transform="translate(1 1)"/>
  <path d="M11 4h20v3h3v3h3v3h3v29h-2v2H11v-2H9V6h2z" fill={edge}/>
  <path d="M8 2h22v3h3v3h3v3h3v29h-2v2H8v-2H6V4h2z" fill="#15151a"/>
  <path d="M9 4h20v3h3v3h3v3h2v26H8V5h1z" fill={paper}/>
  <path d="M8 5h2v33H8zM10 4h18v2H10z" fill={highlight}/>
  <path d="M35 14h2v25H9v-2h26z" fill={edge}/>
  <path d="M28 4v8h2v3h7v-2h-2v-2h-2V8h-3V5z" fill={fold}/><path d="M29 5h2v3h3v3h3v1h-6v-2h-2z" fill={highlight}/>
  {kind==='svod'?<>
   <path d="M11 16h23v17H11z" fill={ink}/><path d="M12 17h21v14H12z" fill="var(--tone-svod-screen, #333345)"/>
   <g fill="var(--tone-svod-grid, #66627e)">{[14,18,22,26,30].map(x=><rect key={x} x={x} y="19" width="1" height="10"/>)}</g>
   <path d="M13 25h3v-4h2v7h3v-9h2v6h3v-3h3v6h2v-3h2" fill="none" stroke="var(--tone-svod-plot, #d3d4ec)" strokeWidth="1.5"/>
   <path d="M12 35h5v1h-5zM19 35h3v1h-3zM29 35h2v1h-2zM33 35h1v1h-1z" fill={edge}/>
  </>:kind==='nit'?<>
   <path d="M11 16h23v19H11z" fill={ink}/>
   <path d="M17 21h6v5h5v4M23 26v5h-6" fill="none" stroke="#a7e1d8" strokeWidth="1.5"/>
   <rect x="12" y="18" width="8" height="6" fill="#75c5b7"/><rect x="25" y="27" width="8" height="6" fill="#75c5b7"/>
   <rect x="12" y="28" width="8" height="6" fill="#75c5b7"/>
  </>:kind==='chess'?<>
   <path d="M11 16h23v19H11z" fill={ink}/>{Array.from({length:15},(_,i)=><rect key={i} x={12+(i%5)*4} y={22+Math.floor(i/5)*4} width="4" height="4" fill={(i+Math.floor(i/5))%2?'#84715e':'#6b5b51'}/>)}
   <path d="M17 31h13v2H15v-3h2v-3h3v-4h-6v-3h2v-3h3v-3h2v2h4v2h3v4h2v8h-2v1z" fill="#2b272b" transform="translate(1 -1)"/>
   <path d="M17 30h2v-3h2v-4h-6v-3h2v-2h2v-3h3v2h3v2h3v3h1v8h-2v1H17zM15 32h16v2H15z" fill="#f2dfb8"/>
   <path d="M25 20h2v9h-2z" fill="#c2a87e"/><rect x="19" y="20" width="2" height="2" fill="#51463c"/>
  </>:<>
   <rect x="11" y="16" width="23" height="17" fill={ink}/><path d="M19 21h-2v2h-2v4h2v2h2v-2h-2v-4h2zM26 21h2v2h2v4h-2v2h-2v-2h2v-4h-2zM23 20h2v3h-1v3h-1v3h-2v-3h1v-3h1z" fill={highlight}/>
  </>}
 </svg>;
}
function ProjectArt({project,detail=false}) {
 const url=safeUrl(project.cover,true),[badUrl,setBadUrl]=useState(null);
 const kind=/шахмат|chess/i.test(project.title)?'chess':/свод|svod/i.test(project.title)?'svod':/нить|nit/i.test(project.title)?'nit':'generic';
 return <div className={'project-art'+(detail?' detail-art':'')+(url&&badUrl!==url?' is-cover':'')}>
 {url&&badUrl!==url?<div className="cover-object"><img src={url} alt={'Обложка: '+project.title} loading="lazy" onError={()=>setBadUrl(url)}/></div>:<FileIcon kind={kind}/>}
 {badUrl===url&&url&&<span className="cover-missing">Обложка недоступна</span>}
 </div>;
}
function ProjectCard({project,onOpen}) {
 return <article className="project"><button className="project-btn" type="button" aria-label={'Подробнее: '+project.title} onClick={e=>onOpen(project,e.currentTarget)}>
  <div className="shelf-stage"><ProjectArt project={project}/><span className="shelf-plank" aria-hidden="true"/></div>
  <div className="project-body"><div className="project-title"><h3>{project.title}</h3></div><div className="project-meta micro">{[project.category,project.year].filter(Boolean).join(' / ')}</div><p className="project-desc">{project.summary}</p></div>
 </button></article>;
}
function ProjectDetail({project}) {
 const links=[[project.url,'Открыть проект'],[project.repo_url,'Исходный код']].map(([url,label])=>[safeUrl(url),label]).filter(([url])=>url);
 const files=list(project.attachments).filter(f=>safeUrl(f?.url,true));
 return <><ProjectArt project={project} detail/>{(project.description||project.summary)&&<p className="detailtext" style={{marginTop:18}}>{project.description||project.summary}</p>}{list(project.stack).length>0&&<div className="detailmeta">{list(project.stack).join(' / ')}</div>}
 {links.length>0&&<div className="linkrow">{links.map(([url,label])=><a key={label} className="outline" href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}</div>}
 {files.length>0&&<><h3>Материалы</h3><div className="filelist">{files.map((f,i)=><a key={f.url+'-'+i} href={safeUrl(f.url,true)} target="_blank" rel="noopener noreferrer">{f.name||'Открыть файл'}</a>)}</div></>}</>;
}
function Brief(){
 const [value,setValue]=useState('Задача: \nСсылка или скриншот: \nКак сейчас и как должно быть: \nЖелаемый срок: '),[message,setMessage]=useState('');
 const field=useRef(null);
 async function copy(){try{await navigator.clipboard.writeText(value);setMessage('Скопировано. Вставьте сообщение в переписку с Hly.');}catch{field.current?.focus();field.current?.select();setMessage('Текст выделен. Используйте команду «Копировать».');}}
 return <><p>Заполните пару строк, скопируйте и отправьте в Telegram: @HlayliWork. Сама форма ничего не отправляет.</p><label htmlFor="briefText" className="brief-label micro">Ваше сообщение</label><textarea ref={field} id="briefText" className="briefarea" rows={6} maxLength={4000} value={value} onChange={e=>setValue(e.target.value)}/><div className="linkrow"><button className="primary" type="button" onClick={copy}>Скопировать сообщение</button><a className="outline" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Открыть Telegram</a></div><p className="feedback" aria-live="polite">{message}</p></>;
}
function Modal({type,title,children,opener,onClose}){
 const ref=useRef(null),closeButton=useRef(null);
 useEffect(()=>{
   const el=ref.current;
   el.showModal();closeButton.current?.focus();
   return ()=>{if(el.open)el.close();if(opener?.isConnected)opener.focus();};
 },[opener]);
 return <dialog ref={ref} id="modal" aria-labelledby="dialogTitle" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current){const r=ref.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
 <div className="diaghead"><span className="micro">{type}</span><button className="closebtn" type="button" aria-label="Закрыть" ref={closeButton} onClick={onClose}>×</button></div><div className="diagbody"><h2 id="dialogTitle">{title}</h2>{children}</div></dialog>;
}
function Notice({children,retry}){return <div className="notice">{children}{retry&&<button type="button" className="tiny" onClick={retry}>Повторить</button>}</div>;}
const SERVICES=[
 ['Доработать сайт','Поправить вёрстку на телефонах, починить форму или добавить страницу в существующий проект.'],
 ['Настроить Telegram-бота','Собрать небольшой сценарий с кнопками и заявками, исправить логику или запустить бота на сервере.'],
 ['Опубликовать проект','Перенести сайт на хостинг, подключить домен и проверить, что после переноса всё открывается и работает.'],
];
function Portfolio(){
 const [modal,setModal]=useState(null);
 function openProject(project,opener){setModal({kind:'project',project,opener});}
 return <>
 <About/>
 <section id="work" className="section work">
  <div className="section-line"><span className="section-marker"><span aria-hidden="true" className="marker-dot"/> Мои проекты</span><span className="micro section-note">Работы / архив</span></div>
  <div className="section-head"><h2>Что я уже сделал</h2><span className="helper work-hint">Выберите проект, чтобы посмотреть подробнее</span></div>
  <div className="shelf cut-panel"><div className="projects" aria-live="polite">
  {projects.map(p=><ProjectCard project={p} onOpen={openProject} key={p.id}/>)}
  </div></div>
 </section>
 <section id="services" className="section services">
  <div className="section-line"><span className="section-marker"><span aria-hidden="true" className="marker-dot"/> Услуги</span></div>
  <h2>Чем могу помочь</h2>
  <div className="servicegrid">{SERVICES.map(([title,desc],i)=><article className="service" key={title}><Glyph kind={['site','bot','host'][i]}/><h3>{title}</h3><p>{desc}</p></article>)}</div>
 </section>
 <section id="contact" className="section contact cut-panel"><div className="contact-copy"><span className="section-marker"><span className="marker-dot" aria-hidden="true"/> Контакт</span><h2>Давайте обсудим задачу.</h2><p>Пришлите ссылку, опишите, что нужно изменить, и укажите желаемый срок. Этого достаточно, чтобы начать разговор.</p></div><div className="contact-actions"><a className="primary tgcta" href={TELEGRAM} target="_blank" rel="noopener noreferrer"><Glyph kind="telegram"/> @HlayliWork</a><button className="brief-secondary" type="button" onClick={e=>setModal({kind:'brief',opener:e.currentTarget})}>Составить сообщение</button></div></section>
 {modal&&<Modal type={modal.kind==='project'?modal.project.category||'Проект':'Контакт'} title={modal.kind==='project'?modal.project.title:'О чём договоримся?'} opener={modal.opener} onClose={()=>setModal(null)}>{modal.kind==='project'?<ProjectDetail project={modal.project}/>:<Brief/>}</Modal>}
 </>;
}


export default function App(){return <><Header/><main id="main" className="wrap"><Portfolio/></main><Footer/></>;}
