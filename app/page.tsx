'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';

const themes = [
  { name: 'Energía', accent: '#ff6b2c', soft: '#ffe1d3', surface: '#f8f7f3' },
  { name: 'Calma', accent: '#4169e1', soft: '#dbe4ff', surface: '#f4f6fb' },
  { name: 'Menta', accent: '#15805a', soft: '#d9f8eb', surface: '#f4faf7' },
  { name: 'Noche', accent: '#b6ff36', soft: '#30352b', surface: '#171916' },
];

const features = [
  { icon: '✓', number: '01', title: 'Tareas bajo control', text: 'Visualiza pendientes, fechas de entrega y avances sin perderte entre mensajes.' },
  { icon: '◷', number: '02', title: 'Sesiones en calendario', text: 'Reúne horarios, enlaces y recordatorios para llegar siempre a tiempo.' },
  { icon: '▶', number: '03', title: 'Grabaciones disponibles', text: 'Vuelve a cada explicación cuando la necesites, desde cualquier dispositivo.' },
  { icon: '☆', number: '04', title: 'Calificaciones claras', text: 'Consulta resultados y comentarios para saber qué mejorar y celebrar cada logro.' },
];

function DashboardPreview({ playful = false }: { playful?: boolean }) {
  return (
    <div className={`dashboard-card ${playful ? 'playful' : ''}`}>
      <div className="dash-top">
        <div className="dash-logo"><span>R</span><b>rexbot{playful ? ' kids' : ''}</b></div>
        <div className="dash-actions"><span aria-hidden="true">⌕</span><span aria-hidden="true">◌</span><span className="avatar">{playful ? 'L' : 'M'}</span></div>
      </div>
      <div className="dash-body">
        <aside>
          <b>{playful ? 'Mi aventura' : 'Mi espacio'}</b>
          <span className="active">⌂ &nbsp; Resumen</span>
          <span>▣ &nbsp; Mis cursos</span>
          <span>□ &nbsp; Tareas</span>
          <span>◷ &nbsp; Sesiones</span>
          <span>☆ &nbsp; Calificaciones</span>
        </aside>
        <div className="dash-main">
          <p className="dash-greeting">LUNES, 24 DE AGOSTO</p>
          <h2>{playful ? '¡Hola, Leo!' : 'Hola, Mariana'} <span>✦</span></h2>
          <p>{playful ? 'Tu siguiente misión está lista.' : 'Este es tu progreso esta semana.'}</p>
          <div className="mini-grid">
            <div className="mini-card blue"><span>{playful ? 'Misiones' : 'Tareas activas'}</span><strong>04</strong></div>
            <div className="mini-card mint"><span>Próxima sesión</span><strong>18:30</strong></div>
            <div className="mini-card orange"><span>{playful ? 'Estrellas' : 'Progreso'}</span><strong>{playful ? '12' : '76%'}</strong></div>
          </div>
          <div className="lesson-row">
            <div className="lesson-art"><span>▶</span></div>
            <div><small>CONTINÚA APRENDIENDO</small><b>{playful ? 'Exploradores digitales' : 'Fundamentos de IA'}</b><span>Lección 6 de 8</span></div>
            <button aria-label="Continuar lección">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [pattern, setPattern] = useState('quiet');
  const [kidsPreview, setKidsPreview] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const theme = themes[themeIndex];

  useEffect(() => {
    const stored = window.localStorage.getItem('rexbot-theme');
    if (stored !== null && Number(stored) < themes.length) setThemeIndex(Number(stored));
  }, []);

  function chooseTheme(index: number) {
    setThemeIndex(index);
    window.localStorage.setItem('rexbot-theme', String(index));
  }

  function submitInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSubmitted(true);
  }

  const themeStyle = {
    '--accent': theme.accent,
    '--accent-soft': theme.soft,
    '--user-surface': theme.surface,
  } as CSSProperties;

  return (
    <main style={themeStyle} className={themeIndex === 3 ? 'night-theme' : ''}>
      <header className="site-header" id="inicio">
        <a className="brand" href="#inicio" aria-label="REXBOT, inicio">
          <span className="brand-mark"><img src="/rexbot-logo.jpeg" alt="" /></span>
          <span>REXBOT</span>
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
          <span className="sr-only">Abrir menú</span>
        </button>
        <nav id="main-nav" className={menuOpen ? 'open' : ''} aria-label="Navegación principal">
          <a href="#plataforma" onClick={() => setMenuOpen(false)}>Plataforma</a>
          <a href="#personaliza" onClick={() => setMenuOpen(false)}>Personaliza</a>
          <a href="#rexbot-kids" onClick={() => setMenuOpen(false)}>Rexbot Kids</a>
          <a className="nav-cta" href="#acceso" onClick={() => setMenuOpen(false)}>Quiero conocerlo</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Aprende a tu ritmo. Avanza con claridad.</p>
          <h1>Tu aprendizaje,<br /><em>todo en un solo lugar.</em></h1>
          <p className="hero-text">Tareas, sesiones, grabaciones y calificaciones en una experiencia simple que se adapta a ti.</p>
          <div className="hero-actions">
            <a className="button primary" href="#plataforma">Explorar la plataforma <span>↗</span></a>
            <a className="text-link" href="#rexbot-kids">Conoce Rexbot Kids <span>→</span></a>
          </div>
          <div className="trust-row">
            <div className="avatars" aria-hidden="true"><span>MJ</span><span>AR</span><span>LC</span></div>
            <p><strong>Una experiencia que acompaña</strong><br />a estudiantes, familias e instructores.</p>
          </div>
        </div>

        <div className="product-stage">
          <div className="float-pill pill-one"><span>✓</span> Tarea completada</div>
          <div className="float-pill pill-two"><span>▶</span> Sesión disponible</div>
          <DashboardPreview />
        </div>
      </section>

      <div className="ticker" aria-label="Funciones de la plataforma">
        <div><span>CONTROL DE TAREAS</span><i>✦</i><span>SESIONES EN VIVO</span><i>✦</i><span>CLASES GRABADAS</span><i>✦</i><span>PROGRESO CLARO</span><i>✦</i><span>EXPERIENCIA PERSONAL</span></div>
      </div>

      <section className="features-section" id="plataforma">
        <div className="section-intro">
          <p className="kicker">TODO LO ESENCIAL</p>
          <h2>Menos vueltas.<br /><em>Más aprendizaje.</em></h2>
          <p>REXBOT reúne tu capacitación cotidiana en un espacio limpio, agradable y fácil de entender.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-meta"><span>{feature.icon}</span><small>{feature.number}</small></div>
              <h3>{feature.title}</h3><p>{feature.text}</p><a href="#acceso" aria-label={`Conocer más sobre ${feature.title}`}>Conocer más <span>→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="personalize-section" id="personaliza" data-pattern={pattern}>
        <div className="personalize-copy">
          <p className="kicker">TU ESPACIO, TUS REGLAS</p>
          <h2>Haz que aprender<br /><em>se sienta como tú.</em></h2>
          <p>Cambia colores y fondos para crear un entorno que te ayude a concentrarte, relajarte o llenarte de energía.</p>
          <div className="control-group">
            <span className="control-label">Elige un color</span>
            <div className="swatches">
              {themes.map((item, index) => (
                <button key={item.name} type="button" aria-label={`Usar tema ${item.name}`} aria-pressed={themeIndex === index} onClick={() => chooseTheme(index)} style={{ background: item.accent }} />
              ))}
            </div>
          </div>
          <div className="control-group">
            <span className="control-label">Elige un ambiente</span>
            <div className="pattern-buttons">
              {['quiet', 'grid', 'bubbles'].map((item) => <button type="button" key={item} aria-pressed={pattern === item} onClick={() => setPattern(item)}>{item === 'quiet' ? 'Limpio' : item === 'grid' ? 'Enfoque' : 'Creativo'}</button>)}
            </div>
          </div>
          <p className="saved-note"><span>✓</span> Tus preferencias se guardan en este dispositivo.</p>
        </div>
        <div className="theme-preview">
          <div className="preview-toolbar"><span>VISTA PREVIA</span><b>{theme.name}</b></div>
          <DashboardPreview />
        </div>
      </section>

      <section className="kids-section" id="rexbot-kids">
        <div className="kids-visual">
          <div className="kids-badge">PARA MENORES<br />DE 15 AÑOS</div>
          <div className="kids-logo-wrap"><img src="/rexbot-kids.jpeg" alt="Logotipo de Rexbot Kids con un dinosaurio verde" /></div>
          <span className="doodle doodle-one">✦</span><span className="doodle doodle-two">〰</span><span className="doodle doodle-three">★</span>
        </div>
        <div className="kids-copy">
          <p className="kicker">APRENDER TAMBIÉN ES JUGAR</p>
          <h2>Una versión para<br /><em>grandes curiosidades.</em></h2>
          <p>Rexbot Kids transforma el seguimiento de cursos en misiones claras, alegres y apropiadas para niñas y niños, siempre con acompañamiento adulto.</p>
          <ul>
            <li><span>01</span><div><b>Supervisión parental</b><small>El adulto consulta actividad, tareas y resultados.</small></div></li>
            <li><span>02</span><div><b>Experiencia adecuada por edad</b><small>Navegación sencilla, lenguaje amable y avances visibles.</small></div></li>
            <li><span>03</span><div><b>Perfiles conectados</b><small>Cada menor aprende en su espacio; la familia conserva el control.</small></div></li>
          </ul>
          <button className="button kids-button" type="button" aria-expanded={kidsPreview} onClick={() => setKidsPreview(!kidsPreview)}>{kidsPreview ? 'Cerrar vista para peques' : 'Ver vista para peques'} <span>→</span></button>
        </div>
        {kidsPreview && <div className="kids-demo" role="region" aria-label="Vista previa de Rexbot Kids"><DashboardPreview playful /></div>}
      </section>

      <section className="journey-section">
        <div className="section-intro centered">
          <p className="kicker">ASÍ DE SIMPLE</p>
          <h2>Entra, aprende,<br /><em>reconoce tu avance.</em></h2>
        </div>
        <div className="journey-steps">
          <article><span>1</span><div className="step-icon">↗</div><h3>Encuentra tu curso</h3><p>Todo lo que necesitas aparece organizado desde el primer momento.</p></article>
          <article><span>2</span><div className="step-icon">▶</div><h3>Aprende a tu manera</h3><p>Asiste en vivo o vuelve a las grabaciones cuando tengas tiempo.</p></article>
          <article><span>3</span><div className="step-icon">✓</div><h3>Convierte avance en logro</h3><p>Entrega tareas y mira tus resultados con comentarios claros.</p></article>
        </div>
      </section>

      <section className="access-section" id="acceso">
        <div className="access-copy">
          <p className="kicker">PRÓXIMAMENTE EN REXBOT.ORG</p>
          <h2>Aprender bien<br /><em>debería sentirse así.</em></h2>
          <p>Déjanos tus datos para recibir novedades del lanzamiento y ser de las primeras personas en conocer la plataforma.</p>
        </div>
        {formSubmitted ? (
          <div className="success-card" role="status"><span>✓</span><h3>¡Gracias por tu interés!</h3><p>Tu registro quedó listo en esta demostración. Muy pronto publicaremos el canal oficial de contacto.</p><button type="button" onClick={() => setFormSubmitted(false)}>Registrar a otra persona</button></div>
        ) : (
          <form className="interest-form" onSubmit={submitInterest}>
            <label>Nombre<input type="text" name="name" placeholder="¿Cómo te llamas?" required /></label>
            <label>Correo electrónico<input type="email" name="email" placeholder="nombre@correo.com" required /></label>
            <label>Me interesa<select name="interest" defaultValue="adult"><option value="adult">Capacitación para adultos</option><option value="kids">Cursos para menores</option><option value="instructor">Impartir cursos</option></select></label>
            <button className="button primary" type="submit">Mantenerme al tanto <span>↗</span></button>
            <small>Sin spam. Sólo novedades relevantes sobre REXBOT.</small>
          </form>
        )}
      </section>

      <footer>
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark"><img src="/rexbot-logo.jpeg" alt="" /></span><span>REXBOT</span></a>
        <p>Aprende a tu ritmo. Avanza con claridad.</p>
        <div><a href="#plataforma">Plataforma</a><a href="#rexbot-kids">Rexbot Kids</a><a href="#acceso">Contacto</a></div>
        <small>© 2026 REXBOT. Diseñado para disfrutar aprender.</small>
      </footer>
    </main>
  );
}
