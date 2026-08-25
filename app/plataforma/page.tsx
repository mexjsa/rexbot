'use client';

import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import './platform.css';

type Section = 'inicio' | 'tareas' | 'calendario' | 'grabaciones' | 'calificaciones';
type Task = { id: number; title: string; course: string; due: string; done: boolean; priority: 'Alta' | 'Media' | 'Baja' };

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: 'inicio', label: 'Inicio', icon: '⌂' }, { id: 'tareas', label: 'Tareas', icon: '□' },
  { id: 'calendario', label: 'Calendario', icon: '◷' }, { id: 'grabaciones', label: 'Grabaciones', icon: '▶' },
  { id: 'calificaciones', label: 'Calificaciones', icon: '☆' },
];

const initialTasks: Task[] = [
  { id: 1, title: 'Mapa de oportunidades con IA', course: 'Fundamentos de IA', due: 'Hoy · 21:00', done: false, priority: 'Alta' },
  { id: 2, title: 'Reflexión: ética y automatización', course: 'Fundamentos de IA', due: '27 ago · 23:59', done: false, priority: 'Media' },
  { id: 3, title: 'Cuestionario de la unidad 2', course: 'Pensamiento digital', due: '29 ago · 18:00', done: false, priority: 'Media' },
  { id: 4, title: 'Presentación del proyecto final', course: 'Comunicación efectiva', due: '2 sep · 20:00', done: false, priority: 'Baja' },
  { id: 5, title: 'Diagnóstico inicial', course: 'Fundamentos de IA', due: 'Entregada el 18 ago', done: true, priority: 'Baja' },
];

const recordings = [
  { id: 1, title: 'Cómo aprende una máquina', course: 'Fundamentos de IA', date: '21 ago 2026', duration: '28 min', progress: 46, color: 'coral' },
  { id: 2, title: 'Datos, patrones y decisiones', course: 'Fundamentos de IA', date: '18 ago 2026', duration: '42 min', progress: 100, color: 'blue' },
  { id: 3, title: 'Diseña mejores instrucciones', course: 'Pensamiento digital', date: '14 ago 2026', duration: '35 min', progress: 72, color: 'mint' },
  { id: 4, title: 'Comunicar ideas que conectan', course: 'Comunicación efectiva', date: '10 ago 2026', duration: '31 min', progress: 0, color: 'purple' },
];

const grades = [
  { name: 'Diagnóstico inicial', course: 'Fundamentos de IA', date: '18 ago', grade: 9.5, feedback: 'Muy buena lectura del contexto y ejemplos claros.' },
  { name: 'Cuestionario: conceptos base', course: 'Fundamentos de IA', date: '12 ago', grade: 8.8, feedback: 'Repasa la diferencia entre modelo y algoritmo.' },
  { name: 'Reto de comunicación', course: 'Comunicación efectiva', date: '8 ago', grade: 9.3, feedback: 'Mensaje claro, directo y bien estructurado.' },
  { name: 'Bitácora digital', course: 'Pensamiento digital', date: '1 ago', grade: 9.1, feedback: 'Excelente reflexión sobre tu proceso.' },
];

const themes = [
  { name: 'Coral', accent: '#ff6b2c', soft: '#ffe1d3', bg: '#f6f5f1' },
  { name: 'Azul', accent: '#4169e1', soft: '#dbe4ff', bg: '#f4f6fb' },
  { name: 'Menta', accent: '#16805b', soft: '#d9f8eb', bg: '#f3faf7' },
  { name: 'Violeta', accent: '#7656d8', soft: '#e8e0ff', bg: '#f7f4fb' },
];

export default function Plataforma() {
  const [active, setActive] = useState<Section>('inicio');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [taskFilter, setTaskFilter] = useState<'pendientes' | 'completadas' | 'todas'>('pendientes');
  const [menuOpen, setMenuOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [background, setBackground] = useState<'clean' | 'grid' | 'soft'>('clean');
  const [kidMode, setKidMode] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [recordingSearch, setRecordingSearch] = useState('');
  const [playing, setPlaying] = useState<(typeof recordings)[number] | null>(null);
  const [gradeDetail, setGradeDetail] = useState<(typeof grades)[number] | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const saved = window.localStorage.getItem('rexbot-platform-theme');
    if (saved && Number(saved) < themes.length) setThemeIndex(Number(saved));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const pendingCount = tasks.filter((task) => !task.done).length;
  const currentTheme = kidMode ? { accent: '#67c900', soft: '#e5ffc5', bg: '#f6fbef' } : themes[themeIndex];
  const shellStyle = { '--platform-accent': currentTheme.accent, '--platform-soft': currentTheme.soft, '--platform-bg': currentTheme.bg } as CSSProperties;
  const filteredTasks = tasks.filter((task) => taskFilter === 'todas' || (taskFilter === 'completadas' ? task.done : !task.done));
  const filteredRecordings = recordings.filter((item) => `${item.title} ${item.course}`.toLowerCase().includes(recordingSearch.toLowerCase()));

  function navigate(section: Section) { setActive(section); setMenuOpen(false); }
  function showToast(message: string) { setToast(message); }
  function chooseTheme(index: number) { setThemeIndex(index); window.localStorage.setItem('rexbot-platform-theme', String(index)); }
  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get('title') || '').trim();
    if (!title) return;
    setTasks((current) => [{ id: Date.now(), title, course: 'Tarea personal', due: String(data.get('due') || 'Sin fecha'), done: false, priority: 'Media' }, ...current]);
    setNewTaskOpen(false); showToast('Tarea personal agregada');
  }

  const user = kidMode ? { initials: 'LS', name: 'Leo Salas', role: 'Perfil supervisado', course: 'Exploradores digitales', progress: '5 de 8 misiones' } : { initials: 'MS', name: 'Mariana Salas', role: 'Estudiante', course: 'Fundamentos de IA', progress: '76% completado' };

  return (
    <main className={`platform-shell platform-bg-${background} ${kidMode ? 'kids-mode' : ''}`} style={shellStyle}>
      {menuOpen && <button className="mobile-scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <aside className={`platform-sidebar ${menuOpen ? 'open' : ''}`}>
        <a className="platform-brand" href="/" aria-label="Volver a REXBOT"><span>R</span><b>rexbot{kidMode ? ' kids' : ''}</b></a>
        <nav aria-label="Secciones de la plataforma">
          {navItems.map((item) => <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => navigate(item.id)}><i>{item.icon}</i>{item.label}{item.id === 'tareas' && pendingCount > 0 ? <small>{pendingCount}</small> : null}</button>)}
        </nav>
        <button className={`kids-switch ${kidMode ? 'on' : ''}`} onClick={() => { setKidMode(!kidMode); setActive('inicio'); }}><span>★</span><p><b>Rexbot Kids</b><small>{kidMode ? 'Volver al perfil adulto' : 'Cambiar de perfil'}</small></p><i>{kidMode ? 'ON' : '→'}</i></button>
        <div className="sidebar-course"><span>CURSO ACTIVO</span><div className="course-dot">{kidMode ? 'ED' : 'IA'}</div><p><b>{user.course}</b><small>{user.progress}</small></p></div>
        <button className="sidebar-profile" onClick={() => setProfileOpen(!profileOpen)}><span>{user.initials}</span><p><b>{user.name}</b><small>{user.role}</small></p><i>•••</i></button>
        {profileOpen && <div className="profile-popover"><button>Mi perfil</button><button>Preferencias</button><a href="/">Cerrar sesión</a></div>}
      </aside>

      <section className="platform-content">
        <header className="platform-topbar">
          <button className="platform-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>☰</button>
          <div className="breadcrumbs"><span>{kidMode ? 'Mi aventura' : 'Mi espacio'}</span><i>/</i><b>{navItems.find((item) => item.id === active)?.label}</b></div>
          <div className="topbar-actions"><button aria-label="Buscar" onClick={() => active === 'grabaciones' ? null : navigate('grabaciones')}>⌕</button><button aria-label="Notificaciones" onClick={() => setNotificationsOpen(!notificationsOpen)}>◌<i /></button><button className="top-avatar" onClick={() => setProfileOpen(!profileOpen)}>{user.initials}</button></div>
          {notificationsOpen && <div className="notification-popover"><span>NOTIFICACIONES</span><article><i>●</i><p><b>Tu sesión comienza hoy a las 18:30</b><small>Hace 12 min</small></p></article><article><i>●</i><p><b>Recibiste una nueva calificación</b><small>Ayer</small></p></article><button onClick={() => setNotificationsOpen(false)}>Marcar como vistas</button></div>}
        </header>

        <div className="platform-main">
          {active === 'inicio' && <HomeView kidMode={kidMode} pendingCount={pendingCount} onCustomize={() => setCustomizerOpen(true)} onNavigate={navigate} onToast={showToast} />}
          {active === 'tareas' && <TasksView tasks={filteredTasks} filter={taskFilter} setFilter={setTaskFilter} toggle={(id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task))} onNew={() => setNewTaskOpen(true)} />}
          {active === 'calendario' && <CalendarView onToast={showToast} kidMode={kidMode} />}
          {active === 'grabaciones' && <RecordingsView items={filteredRecordings} search={recordingSearch} setSearch={setRecordingSearch} onPlay={setPlaying} />}
          {active === 'calificaciones' && <GradesView onDetail={setGradeDetail} />}
        </div>
      </section>

      {customizerOpen && <Customizer themeIndex={themeIndex} background={background} chooseTheme={chooseTheme} setBackground={setBackground} close={() => setCustomizerOpen(false)} />}
      {newTaskOpen && <Modal title="Nueva tarea personal" close={() => setNewTaskOpen(false)}><form className="new-task-form" onSubmit={addTask}><label>Nombre<input name="title" placeholder="Ej. Repasar lección 6" autoFocus required /></label><label>Fecha límite<input name="due" type="date" required /></label><div><button type="button" onClick={() => setNewTaskOpen(false)}>Cancelar</button><button className="modal-primary" type="submit">Agregar tarea</button></div></form></Modal>}
      {playing && <Modal title={playing.title} close={() => setPlaying(null)} wide><div className={`video-stage ${playing.color}`}><button aria-label="Reproducir" onClick={() => showToast('Reproducción iniciada')}>▶</button><span>00:00 / {playing.duration}</span></div><div className="video-info"><p><b>{playing.course}</b><span>Grabada el {playing.date}</span></p><button onClick={() => showToast('Marcada para ver después')}>＋ Guardar</button></div></Modal>}
      {gradeDetail && <Modal title="Detalle de calificación" close={() => setGradeDetail(null)}><div className="grade-detail"><div><strong>{gradeDetail.grade}</strong><span>de 10</span></div><h3>{gradeDetail.name}</h3><small>{gradeDetail.course} · {gradeDetail.date}</small><p><b>Comentario del instructor</b>{gradeDetail.feedback}</p></div></Modal>}
      {toast && <div className="platform-toast" role="status"><span>✓</span>{toast}</div>}
    </main>
  );
}

function PageHeading({ eyebrow, title, text, action }: { eyebrow: string; title: string; text: string; action?: React.ReactNode }) {
  return <div className="page-heading"><div><p>{eyebrow}</p><h1>{title}</h1><small>{text}</small></div>{action}</div>;
}

function HomeView({ kidMode, pendingCount, onCustomize, onNavigate, onToast }: { kidMode: boolean; pendingCount: number; onCustomize: () => void; onNavigate: (s: Section) => void; onToast: (s: string) => void }) {
  const stats = kidMode ? [{ label: 'Misiones pendientes', value: String(pendingCount), note: '2 para esta semana', tone: 'blue' }, { label: 'Próxima aventura', value: '18:30', note: 'Hoy · Club digital', tone: 'green' }, { label: 'Estrellas ganadas', value: '12', note: '+3 esta semana', tone: 'orange' }] : [{ label: 'Tareas por entregar', value: String(pendingCount), note: '2 esta semana', tone: 'blue' }, { label: 'Próxima sesión', value: '18:30', note: 'Hoy · IA práctica', tone: 'green' }, { label: 'Promedio general', value: '9.2', note: '+0.4 este mes', tone: 'orange' }];
  return <>
    <div className="welcome-row"><div><p>LUNES, 24 DE AGOSTO</p><h1>{kidMode ? '¡Hola, Leo!' : 'Hola, Mariana'} <span>✦</span></h1><small>{kidMode ? 'Tu siguiente misión está lista. ¿Comenzamos?' : 'Aquí tienes todo lo necesario para continuar avanzando.'}</small></div><button className="customize-button" onClick={onCustomize}>✦ Personalizar</button></div>
    <div className="platform-stats">{stats.map((stat) => <article className={stat.tone} key={stat.label}><span>{stat.label}</span><strong>{stat.value}</strong><small>{stat.note}</small></article>)}</div>
    <div className="platform-columns"><section className="learning-card"><div className="card-heading"><div><span>CONTINÚA APRENDIENDO</span><h2>{kidMode ? 'Exploradores digitales' : 'Fundamentos de IA'}</h2></div><button onClick={() => onNavigate('grabaciones')}>Ver curso →</button></div><div className="lesson-banner"><div className="play-circle">▶</div><p><small>LECCIÓN 6 DE 8</small><b>{kidMode ? 'Entrena a tu robot' : 'Cómo aprende una máquina'}</b><span>28 min · Sesión grabada</span></p><button onClick={() => onNavigate('grabaciones')}>Continuar</button></div><div className="course-progress"><span style={{ width: '76%' }} /><p><b>76%</b> completado</p></div></section>
      <section className="agenda-card"><div className="card-heading"><div><span>HOY</span><h2>Tu agenda</h2></div><button onClick={() => onNavigate('calendario')}>Calendario →</button></div><article><time><b>18:30</b><small>45 min</small></time><div><span className="live-dot">EN VIVO</span><b>{kidMode ? 'Club de exploradores' : 'IA práctica: laboratorio'}</b><small>Con Alejandro Ruiz</small></div><button className="join-mini" onClick={() => onToast('Enlace de sesión preparado')}>Unirme</button></article><article><time><b>21:00</b><small>Entrega</small></time><div><span className="task-dot">TAREA</span><b>Mapa de oportunidades</b><small>Unidad 2</small></div></article></section></div>
  </>;
}

function TasksView({ tasks, filter, setFilter, toggle, onNew }: { tasks: Task[]; filter: string; setFilter: (f: 'pendientes' | 'completadas' | 'todas') => void; toggle: (id: number) => void; onNew: () => void }) {
  return <><PageHeading eyebrow="ORGANIZA TU SEMANA" title="Mis tareas" text="Prioriza entregas y marca tu avance en un solo lugar." action={<button className="page-primary" onClick={onNew}>＋ Nueva tarea personal</button>} />
    <div className="task-toolbar"><div>{(['pendientes', 'completadas', 'todas'] as const).map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}</div><span>{tasks.length} resultados</span></div>
    <section className="task-list">{tasks.length ? tasks.map((task) => <article className={task.done ? 'done' : ''} key={task.id}><button className="task-check" aria-label={task.done ? 'Marcar pendiente' : 'Marcar completada'} onClick={() => toggle(task.id)}>{task.done ? '✓' : ''}</button><div><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span><h3>{task.title}</h3><p>{task.course}</p></div><time>{task.due}</time><button className="task-more">•••</button></article>) : <div className="empty-state"><span>✓</span><h3>No hay tareas aquí</h3><p>Cambia el filtro o agrega una tarea personal.</p></div>}</section></>;
}

function CalendarView({ onToast, kidMode }: { onToast: (s: string) => void; kidMode: boolean }) {
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  return <><PageHeading eyebrow="TU TIEMPO, EN ORDEN" title="Calendario" text="Sesiones, entregas y recordatorios de agosto de 2026." action={<button className="page-primary" onClick={() => onToast('Recordatorio agregado a tu agenda')}>＋ Crear recordatorio</button>} />
    <div className="calendar-layout"><section className="calendar-card"><header><button>←</button><h2>Agosto 2026</h2><button>→</button></header><div className="weekdays">{['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'].map((d) => <span key={d}>{d}</span>)}</div><div className="calendar-grid">{Array.from({ length: 5 }, (_, i) => <span className="muted-day" key={`empty-${i}`} />)}{days.map((day) => <button className={`${day === 24 ? 'today' : ''} ${[24, 27, 29].includes(day) ? 'has-event' : ''}`} key={day}><span>{day}</span>{day === 24 && <i className="event-live" />}{day === 27 && <i className="event-task" />}{day === 29 && <i className="event-session" />}</button>)}</div></section>
      <aside className="upcoming-card"><div className="card-heading"><div><span>PRÓXIMOS EVENTOS</span><h2>Esta semana</h2></div></div><article><time><b>24</b><small>AGO</small></time><div><span className="live-dot">HOY · 18:30</span><b>{kidMode ? 'Club de exploradores' : 'IA práctica: laboratorio'}</b><small>Sesión en vivo · 45 min</small></div><button onClick={() => onToast('Enlace de sesión preparado')}>Unirme</button></article><article><time><b>27</b><small>AGO</small></time><div><span className="task-dot">23:59</span><b>Reflexión: ética y automatización</b><small>Entrega de tarea</small></div></article><article><time><b>29</b><small>AGO</small></time><div><span className="session-dot">18:00</span><b>Tutoría grupal</b><small>Sesión en vivo · 30 min</small></div></article></aside></div></>;
}

function RecordingsView({ items, search, setSearch, onPlay }: { items: typeof recordings; search: string; setSearch: (s: string) => void; onPlay: (r: (typeof recordings)[number]) => void }) {
  return <><PageHeading eyebrow="REPASA CUANDO QUIERAS" title="Sesiones grabadas" text="Continúa exactamente donde te quedaste, desde cualquier dispositivo." />
    <div className="recording-toolbar"><label>⌕<input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar una grabación" /></label><select aria-label="Filtrar por curso"><option>Todos los cursos</option><option>Fundamentos de IA</option><option>Pensamiento digital</option></select></div>
    <section className="recording-grid">{items.map((item) => <article key={item.id}><button className={`recording-cover ${item.color}`} onClick={() => onPlay(item)}><span>▶</span><small>{item.duration}</small></button><div><span>{item.course}</span><h3>{item.title}</h3><small>{item.date}</small><div className="watch-progress"><i style={{ width: `${item.progress}%` }} /></div><p>{item.progress === 100 ? 'Vista completa' : item.progress ? `${item.progress}% visto` : 'Sin comenzar'}</p></div></article>)}</section></>;
}

function GradesView({ onDetail }: { onDetail: (g: (typeof grades)[number]) => void }) {
  const average = (grades.reduce((sum, item) => sum + item.grade, 0) / grades.length).toFixed(1);
  return <><PageHeading eyebrow="RECONOCE TU AVANCE" title="Calificaciones" text="Resultados y comentarios que te ayudan a seguir mejorando." />
    <div className="grade-summary"><article><span>PROMEDIO GENERAL</span><strong>{average}</strong><small>de 10</small></article><div><p><b>Fundamentos de IA</b><span>9.2</span></p><i><b style={{ width: '92%' }} /></i><p><b>Pensamiento digital</b><span>9.1</span></p><i><b style={{ width: '91%' }} /></i><p><b>Comunicación efectiva</b><span>9.3</span></p><i><b style={{ width: '93%' }} /></i></div></div>
    <section className="grade-table"><header><span>ACTIVIDAD</span><span>FECHA</span><span>CALIFICACIÓN</span><span /></header>{grades.map((grade) => <article key={grade.name}><div><b>{grade.name}</b><small>{grade.course}</small></div><time>{grade.date}</time><strong>{grade.grade}</strong><button onClick={() => onDetail(grade)}>Ver comentario →</button></article>)}</section></>;
}

function Customizer({ themeIndex, background, chooseTheme, setBackground, close }: { themeIndex: number; background: string; chooseTheme: (i: number) => void; setBackground: (b: 'clean' | 'grid' | 'soft') => void; close: () => void }) {
  return <><button className="drawer-scrim" aria-label="Cerrar personalización" onClick={close} /><aside className="customizer-drawer"><header><div><span>MI EXPERIENCIA</span><h2>Personalizar</h2></div><button onClick={close}>×</button></header><p>Elige el ambiente que te ayude a disfrutar y concentrarte mejor.</p><section><b>Color principal</b><div className="theme-options">{themes.map((theme, index) => <button key={theme.name} aria-pressed={themeIndex === index} onClick={() => chooseTheme(index)}><i style={{ background: theme.accent }} /><span>{theme.name}</span></button>)}</div></section><section><b>Fondo</b><div className="background-options">{(['clean', 'grid', 'soft'] as const).map((item) => <button className={item} key={item} aria-pressed={background === item} onClick={() => setBackground(item)}><i /><span>{item === 'clean' ? 'Limpio' : item === 'grid' ? 'Enfoque' : 'Suave'}</span></button>)}</div></section><div className="drawer-note"><span>✓</span><p><b>Guardado automáticamente</b><small>Tus colores permanecen en este dispositivo.</small></p></div></aside></>;
}

function Modal({ title, close, wide = false, children }: { title: string; close: () => void; wide?: boolean; children: React.ReactNode }) {
  return <div className="modal-layer" role="dialog" aria-modal="true" aria-label={title}><button className="modal-scrim" aria-label="Cerrar" onClick={close} /><section className={`platform-modal ${wide ? 'wide' : ''}`}><header><h2>{title}</h2><button onClick={close}>×</button></header>{children}</section></div>;
}
