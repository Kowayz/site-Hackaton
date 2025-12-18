// JS minimal : thème, nav mobile, équipe + modale, actus.

document.addEventListener('DOMContentLoaded', () => {
  /* === Thème === */
  const THEME_KEY = 'theme';
  const mqDark = window.matchMedia?.('(prefers-color-scheme: dark)');

  const getSaved = () => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(THEME_KEY, v); } catch {} };

  const applyTheme = t => {
  const theme = t === 'dark' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', theme);
  const btn = document.querySelector('.theme__toggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('title', isDark ? 'Mode clair' : 'Mode sombre');
    // animation fluide du switch
    btn.style.justifyContent = isDark ? 'flex-end' : 'flex-start';
  }
};


  applyTheme(getSaved() || (mqDark?.matches ? 'dark' : 'light'));

  document.querySelector('.theme__toggle')?.addEventListener('click', () => {
    const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); save(next);
  });

  mqDark?.addEventListener('change', e => { if (!getSaved()) applyTheme(e.matches ? 'dark' : 'light'); });

  /* === Nav mobile === */
  const navToggle = document.querySelector('.nav__toggle');
  const navLinks  = document.getElementById('nav-links');
  const setExpanded = v => navToggle?.setAttribute('aria-expanded', String(v));

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      setExpanded(open);
    });
    const mq = window.matchMedia?.('(min-width: 681px)');
    mq?.addEventListener('change', () => { navLinks.classList.remove('is-open'); setExpanded(false); });
  }

  /* === Données équipe (placeholder) === */
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  const team = [
    { name:'Irfane Ibrahim', 
      role:'Chef de projet', 
      desc:'Caca pipi popo',
      imageUrl:'https://i.pinimg.com/1200x/ce/5c/a8/ce5ca89f32a3ce557c387647a8217759.jpg',
      bio:'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla',
      career:[
        {when:'2023–2025', what:'Chef de projet — Creative Studio', detail:'Pilotage multi-squads, discovery & delivery.'},
        {when:'2020–2023', what:'Product Owner — SaaS B2B', detail:'Roadmap, KPI, go-to-market.'}
      ],
      skills:['Modo Discord','cool','Fais pipi au lit'],
      links:{email:'#', linkedin:'#', github:'#'}
    },
    { name:'Mortadha Dhifallah', 
      role:'Infra/Ops & Déploiement (DevOps)', 
      desc:'Caca pipi popo',
      imageUrl:'https://i.pinimg.com/736x/3e/43/37/3e4337718dd63dfb99b49233f990a725.jpg',
      bio:'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla  ',
      career:[
        {when:'2022–2025', what:'DevOps — Creative Studio', detail:'IaC, pipelines, monitoring.'},
        {when:'2019–2022', what:'SRE — e-commerce', detail:'SLA, autoscaling, coûts.'}
      ],
      skills:['Dans le bon'],
      links:{email:'#', linkedin:'#', github:'#'}
    },
    { name:'Adam Cohen', 
      role:'Infra/Ops & Déploiement (DevOps)', 
      desc:'Caca pipi popo',
      imageUrl:'https://i.pinimg.com/736x/a6/8e/32/a68e32875777de012683a18db1037b7e.jpg',
      bio:'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla',
      career:[
        {when:'2023–2025', what:'SRE — Creative Studio', detail:'Alerting, SLO, tests de chaos.'},
        {when:'2018–2023', what:'DevOps — Fintech', detail:'Sécurité & conformité.'}
      ],
      skills:['Juif','Soutient Fugu',],
      links:{email:'#', linkedin:'#', github:'#'}
    },
    { name:'Ethan Geslin', 
      role:'Marketing digital / Dev', 
      desc:'Caca pipi popo',
      imageUrl:'https://i.pinimg.com/736x/a7/11/6f/a7116f10af4e54b06253902d6f0e2324.jpg',
      bio:'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla',
      career:[
        {when:'2022–2025', what:'Growth Engineer — Creative Studio', detail:'Expériences, SEO, tracking.'},
        {when:'2019–2022', what:'Front-end dev — agence', detail:'Intégrations headless CMS.'}
      ],
      skills:['chic type',],
      links:{email:'#', linkedin:'#', github:'#'}
    },
    { name:'Inaya Fabregat', 
      role:'Support & Documentation', 
      desc:'Caca pipi popo',
      imageUrl:'https://i.pinimg.com/736x/6f/ae/c1/6faec1c2e91836f109f89506249c056d.jpg',
      bio:'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla',
      career:[
        {when:'2021–2025', what:'Support lead — Creative Studio', detail:'SLA, qualité, NPS.'},
        {when:'2017–2021', what:'Tech writer — SaaS', detail:'Docs, tutoriels et FAQ.'}
      ],
      skills:['Dans le bon'],
      links:{email:'#', linkedin:'#', github:'#'}
    },
    {
      name: 'Lina Boumediene',
      role: 'Support & Documentation',
      desc: 'Caca pipi popo',
      imageUrl: 'https://i.pinimg.com/736x/77/2c/49/772c49a5ff6f96fdf1884f007ed68197.jpg',
      bio: 'Blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla blablabla',
      career: [
        { when: '2024–2025', what: 'UI/UX Designer — Creative Studio', detail: 'Design system, maquettes, accessibilité.' },
        { when: '2021–2024', what: 'Designer — Start-up SaaS', detail: 'Prototypage et tests utilisateurs.' }
      ],
      skills: ['Dans le bon'],
      links: { email: '#', linkedin: '#', github: '#' }
    }

    
  ];

  const teamGrid = document.querySelector('.team-grid');
  if (teamGrid) {
    team.forEach((m, i) => {
      const card = document.createElement('article');
      card.className = 'member glass gborder';
      card.innerHTML =
        `<img class="member__avatar" src="${esc(m.imageUrl)}" alt="${esc(m.name)}" width="96" height="96" loading="lazy">
         <h3 class="member__name">${esc(m.name)}</h3>
         <p class="member__role">${esc(m.role)}</p>
         <p class="member__desc">${esc(m.desc)}</p>`;
      card.tabIndex = 0;
      card.role = 'button';
      card.ariaLabel = `Voir la fiche de ${m.name}`;
      const open = () => openMember(i);
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }});
      teamGrid.appendChild(card);
    });
  }

  /* === Modale membre === */
  const modal   = document.getElementById('memberModal');
  const mAvatar = document.getElementById('memberAvatar');
  const mName   = document.getElementById('memberName');
  const mRole   = document.getElementById('memberRole');
  const mBio    = document.getElementById('memberBio');
  const mCareer = document.getElementById('memberCareer');
  const mSkills = document.getElementById('memberSkills');
  const mLinks  = document.getElementById('memberLinks');
  let lastFocused = null;

  function openMember(idx){
    const p = team[idx]; if (!p) return;
    mAvatar.src = p.imageUrl.replace('/96/96','/240/240'); mAvatar.alt = p.name;
    mName.textContent = p.name; mRole.textContent = p.role; mBio.textContent = p.bio || p.desc || '';

    mCareer.innerHTML = (p.career || []).map(c =>
      `<li><span class="when">${esc(c.when)}</span><strong>${esc(c.what)}</strong> — ${esc(c.detail||'')}</li>`
    ).join('');

    mSkills.innerHTML = (p.skills || []).map(s => `<li>${esc(s)}</li>`).join('');

    const links = [];
    if (p.links?.email)    links.push(`<a href="mailto:${esc(p.links.email)}">✉️ Email</a>`);
    if (p.links?.linkedin) links.push(`<a href="${esc(p.links.linkedin)}" target="_blank" rel="noreferrer">in LinkedIn</a>`);
    if (p.links?.github)   links.push(`<a href="${esc(p.links.github)}" target="_blank" rel="noreferrer">🐙 GitHub</a>`);
    mLinks.innerHTML = links.join('') || '<span style="opacity:.7">—</span>';

    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden','false');
    modal.querySelector('.modal__close').focus();
  }

  function closeModal(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden','true');
    lastFocused?.focus?.();
  }

  modal.addEventListener('click', e => { if (e.target?.hasAttribute('data-close')) closeModal(); });
  document.addEventListener('keydown', e => { if (modal.classList.contains('is-open') && e.key === 'Escape') closeModal(); });

  /* === Avancement (filtres) === */
  const updates = [
    { date:'2025-10-10', title:'Liste prénom', status:'livre', who:'Alex', desc:'livré mais faut rajouter Lina' },
    { date:'2025-10-12', title:'api secrète', status:'bloque', who:'Lina', desc:'En gros on est bloqué' },
    { date:'2025-10-16', title:'GLPI', status:'en-cours', who:'Adam', desc:'Jmappel Adam jme bave dessus lol' },
    { date:'2025-10-17', title:'Le site', status:'en-cours', who:'Ethan', desc:'Bah en gros la ça avance' }
  ];

  const STATUS = {
    'en-cours': { cls:'badge--en-cours', label:'en cours' },
    'bloque':   { cls:'badge--bloque',   label:'bloqué' },
    'livre':    { cls:'badge--livre',    label:'livré' }
  };

  const updatesWrap = document.querySelector('.updates');
  const renderUpdates = (filter='tous') => {
    if (!updatesWrap) return;
    updatesWrap.innerHTML = '';
    updates.slice().sort((a,b) => a.date < b.date ? 1 : -1).forEach(u => {
      if (filter !== 'tous' && u.status !== filter) return;
      const st = STATUS[u.status] || STATUS['en-cours'];
      const el = document.createElement('article');
      el.className = 'update glass gborder';
      el.innerHTML =
        `<div class="update__top">
           <span class="badge ${st.cls}">${st.label}</span>
           <span class="update__meta">${u.date} · ${u.who||''}</span>
         </div>
         <h3 class="update__title">${u.title}</h3>
         <p class="update__desc">${u.desc}</p>`;
      updatesWrap.appendChild(el);
    });
  };

  document.querySelector('.updates-controls')?.addEventListener('click', e => {
    const btn = e.target.closest('.ubtn'); if (!btn) return;
    document.querySelectorAll('.ubtn').forEach(b => b.classList.remove('ubtn--active'));
    btn.classList.add('ubtn--active');
    renderUpdates(btn.dataset.filter || 'tous');
  });

  renderUpdates('tous');

  /* === Nettoyage de vieux blocs (sécurité) === */
  ['#projects','#stats','#miniChart','#visitorStatsChart','#revenueChart','#opsChart','#leadsChart','.project-masonry','.kpi-grid']
    .forEach(sel => document.querySelectorAll(sel).forEach(n => n.remove()));
});
