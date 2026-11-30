 "use client";

import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Award, BarChart3, CalendarDays, ChevronDown, CircleHelp, Crosshair, Dumbbell, History, LayoutDashboard, Plus, Search, Settings, Target, Trophy, UserRound, Users, X } from "lucide-react";

type Shot = { x: number; y: number; score: number };
const initialShots: Shot[] = [
  {x: 0, y: 0, score: 10.9}, {x: 8, y: -10, score: 10.4}, {x: -13, y: 7, score: 10.1},
  {x: 16, y: 13, score: 9.8}, {x: -19, y: -8, score: 9.7}, {x: 4, y: 21, score: 9.6},
  {x: -6, y: -24, score: 9.5}, {x: 25, y: -15, score: 9.3}
];
const nav = [
  {name:"Обзор", icon:LayoutDashboard}, {name:"Тренировки", icon:Dumbbell},
  {name:"История", icon:History}, {name:"Аналитика", icon:BarChart3},
  {name:"Тренер", icon:Users}, {name:"Соревнования", icon:Trophy}
];

export default function Home() {
  const [section, setSection] = useState("Обзор");
  const [shots, setShots] = useState<Shot[]>(initialShots);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [discipline, setDiscipline] = useState("Пневматический пистолет · 10 м");
  const [series, setSeries] = useState("1");
  const [saved, setSaved] = useState(false);
  const total = useMemo(() => shots.reduce((a,s)=>a+s.score,0), [shots]);
  const average = shots.length ? total/shots.length : 0;
  function addShot(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX-rect.left)/rect.width-.5)*160;
    const y = ((e.clientY-rect.top)/rect.height-.5)*160;
    const score = Math.max(0, Math.min(10.9, +(10.9-Math.sqrt(x*x+y*y)/17).toFixed(1)));
    setShots(v=>[...v,{x,y,score}]); setSaved(false);
  }
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Crosshair size={22}/></div><span>SHOT<span className="lime">LOG</span></span></div>
      <div className="workspace-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
      <nav>{nav.map(item=><button key={item.name} className={`nav-item ${section===item.name?"active":""}`} onClick={()=>setSection(item.name)}><item.icon size={18}/><span>{item.name}</span>{item.name==="Тренировки"&&<span className="nav-plus">+</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help"><CircleHelp size={17}/><span>Центр помощи</span></div><div className="profile"><div className="avatar">АС</div><div><b>Алексей Смирнов</b><small>Спортсмен</small></div><Settings size={17} className="muted"/></div></div>
    </aside>
    <section className="main">
      <header className="topbar"><div className="crumb">Мой кабинет <span>/</span> <b>{section}</b></div><div className="top-actions"><button className="icon-btn"><Search size={18}/></button><button className="date-pill"><CalendarDays size={16}/> 1 декабря 2026 <ChevronDown size={14}/></button><div className="avatar small">АС</div></div></header>
      {section==="Обзор" ? <>
        <div className="welcome-row"><div><div className="eyebrow">ВТОРНИК, 1 ДЕКАБРЯ</div><h1>Хорошая работа, Алексей <span>✦</span></h1><p className="sub">Последовательность формирует результат. Продолжайте в том же духе.</p></div><button className="primary" onClick={()=>setSessionOpen(true)}><Plus size={18}/> Новая тренировка</button></div>
        <div className="stats">
          <div className="stat-card"><div className="stat-head">ТРЕНИРОВКИ <Dumbbell size={17}/></div><div className="stat-value">12 <small>за месяц</small></div><div className="stat-foot positive"><ArrowUpRight size={15}/> +3 к прошлому месяцу</div></div>
          <div className="stat-card"><div className="stat-head">СРЕДНИЙ РЕЗУЛЬТАТ <Target size={17}/></div><div className="stat-value">10.24 <small>/ 10.9</small></div><div className="stat-foot positive"><ArrowUpRight size={15}/> +0.18 за 30 дней</div></div>
          <div className="stat-card"><div className="stat-head">ВЫСТРЕЛЫ <Activity size={17}/></div><div className="stat-value">486 <small>всего</small></div><div className="stat-foot">За последние 30 дней</div></div>
          <div className="stat-card"><div className="stat-head">ЛУЧШАЯ СЕРИЯ <Award size={17}/></div><div className="stat-value">105.6 <small>/ 109</small></div><div className="stat-foot positive"><ArrowUpRight size={15}/> Новый личный рекорд</div></div>
        </div>
        <div className="content-grid">
          <div className="panel training-panel"><div className="panel-heading"><div><h2>Последняя тренировка</h2><p>Сегодня, 09:42 · Тир №2</p></div><button className="text-btn" onClick={()=>setSection("История")}>Вся история →</button></div>
            <div className="session-summary"><div><span className="eyebrow">ИТОГОВЫЙ РЕЗУЛЬТАТ</span><div className="big-score">103.4<span> / 109</span></div><div className="score-note"><span className="dot"/> 10 выстрелов · Пневматический пистолет 10 м</div></div><div className="ring"><div><b>94.9%</b><small>точность</small></div></div></div>
            <div className="divider"/><div className="panel-heading compact"><div><h3>Распределение попаданий</h3><p>Текущая тренировка</p></div><span className="tag">10 выстрелов</span></div>
            <TargetView shots={initialShots}/>
          </div>
          <div className="right-col">
            <div className="panel progress-panel"><div className="panel-heading"><div><h2>Динамика результата</h2><p>Средний балл за неделю</p></div><button className="more">•••</button></div><div className="chart"><div className="y-labels"><span>10.8</span><span>10.4</span><span>10.0</span><span>9.6</span></div><svg viewBox="0 0 420 150" preserveAspectRatio="none"><path d="M0 115 C35 108 42 82 82 91 S135 65 166 76 S220 45 250 60 S302 28 334 43 S385 15 420 20" fill="none" stroke="#b8f34b" strokeWidth="3" strokeLinecap="round"/><path d="M0 115 C35 108 42 82 82 91 S135 65 166 76 S220 45 250 60 S302 28 334 43 S385 15 420 20 L420 150 L0 150Z" fill="url(#area)" opacity=".18"/><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b8f34b"/><stop offset="1" stopColor="#b8f34b" stopOpacity="0"/></linearGradient></defs></svg><div className="x-labels"><span>ПН</span><span>ВТ</span><span>СР</span><span>ЧТ</span><span>ПТ</span><span>СБ</span><span>ВС</span></div></div><div className="chart-foot"><span>На этой неделе</span><b className="positive">+2.4% <ArrowUpRight size={14}/></b></div></div>
            <div className="panel goals"><div className="panel-heading"><div><h2>Цели на месяц</h2><p>Ваш прогресс</p></div><button className="more">•••</button></div><div className="goal-row"><div className="goal-icon"><Target size={18}/></div><div className="goal-info"><b>Тренировочные дни</b><small>12 из 16 дней</small><div className="progress"><i style={{width:"75%"}}/></div></div><strong>75%</strong></div><div className="goal-row"><div className="goal-icon"><Crosshair size={18}/></div><div className="goal-info"><b>Количество выстрелов</b><small>486 из 600</small><div className="progress"><i style={{width:"81%"}}/></div></div><strong>81%</strong></div></div>
          </div>
        </div>
      </> : <div className="placeholder"><div className="placeholder-icon"><Crosshair size={26}/></div><h1>{section}</h1><p>Раздел подготовлен в структуре SHOTLOG. Интерактивный сценарий тренировки доступен в демо-режиме.</p><button className="primary" onClick={()=>setSessionOpen(true)}><Plus size={18}/> Начать тренировку</button></div>}
      <footer>SHOTLOG <span>·</span> Спортивный дневник стрелка <span className="footer-right">Демо-версия интерфейса</span></footer>
    </section>
    {sessionOpen&&<div className="modal-backdrop"><div className="modal"><div className="modal-head"><div><span className="eyebrow">НОВАЯ ЗАПИСЬ</span><h2>Тренировка</h2></div><button className="icon-btn" onClick={()=>setSessionOpen(false)}><X size={19}/></button></div><label className="field-label">Дисциплина</label><select value={discipline} onChange={e=>setDiscipline(e.target.value)}><option>Пневматический пистолет · 10 м</option><option>Пневматическая винтовка · 10 м</option><option>Малокалиберный пистолет · 25 м</option><option>Винтовка · 50 м</option><option>Практическая стрельба</option></select><div className="target-instruction"><b>Добавьте попадания</b><span>Нажимайте на мишень, чтобы отметить выстрелы</span></div><TargetView shots={shots} interactive onShot={addShot}/><div className="session-controls"><div><small>Выстрелов</small><b>{shots.length}</b></div><div><small>Сумма</small><b>{total.toFixed(1)}</b></div><div><small>Средний</small><b>{average.toFixed(2)}</b></div></div><div className="modal-actions"><button className="secondary" onClick={()=>setShots([])}>Очистить</button><button className="primary" onClick={()=>{setSaved(true);setSessionOpen(false);setSection("История")}}>Сохранить тренировку</button></div>{saved&&<p className="saved-note">Запись сохранена в демо-сессии.</p>}</div></div>}
  </main>;
}

function TargetView({shots,interactive=false,onShot}:{shots:Shot[];interactive?:boolean;onShot?:(e:React.MouseEvent<HTMLDivElement>)=>void}) {
 return <div className={`target-wrap ${interactive?"clickable":""}`} onClick={onShot}><div className="target"><div className="target-ring r1"/><div className="target-ring r2"/><div className="target-ring r3"/><div className="target-ring r4"/><div className="target-ring r5"/><div className="target-ring r6"/><div className="target-center"/>{shots.map((s,i)=><span key={i} className="shot-dot" style={{left:`calc(50% + ${s.x/1.6}%)`,top:`calc(50% + ${s.y/1.6}%)`}}/> )}</div></div>
}
