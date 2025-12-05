// ----------------- Meyzeek Legacy: Community Story -----------------

// === TIMELINE DATA ===
const TIMELINE = [
  { year: 1917, title: "Albert E. Meyzeek’s Legacy", text: 'Learn about our namesake <a href="albert.html">here</a>.' },
  { year: 1998, title: "STEM Excellence Recognized", text: "Robotics, Science Olympiad, and advanced STEM programs earn district acclaim." },
  { year: 2010, title: "Technology Student Association (TSA)", text: "Meyzeek joins the TSA, inspiring leadership and innovation through technology." },
  { year: 2020, title: "Virtual Learning Innovation", text: "Students adapt and create through online collaboration and digital STEM tools." },
  { year: 2024, title: "National Recognition", text: "Science Olympiad and TSA projects achieve state and national awards." },
];

// === INNOVATION PROJECTS ===
const PROJECTS = [
  {
    img: "assets/school/science_olympiad_1.jpeg",
    title: "Science Olympiad Champions",
    caption: "Regional Winners 2025",
    body: "Meyzeek’s Science Olympiad team proudly represents innovation and teamwork, combining technology and critical thinking to achieve statewide recognition."
  },
  {
    img: "assets/school/students_bicycle.jpeg",
    title: "Engineering in Action",
    caption: "Hands-on STEM Project",
    body: "Students apply physics and design principles by assembling real-world models—bringing textbook concepts to life through collaboration."
  },
  {
    img: "assets/school/governors_cup_stage.jpg",
    title: "Governor’s Cup Success",
    caption: "Academic Excellence",
    body: "A celebration of academic achievement, where Meyzeek’s scholars showcase their mastery in science, math, and language arts competitions."
  }
];

// === LEADERS AND CLUBS ===
const LEADERS = [
  {
    front: "assets/school/meyzeek_crest.png",
    name: "Debate Club",
    role: "Vice President – Public Speaking",
    back: "Developing critical thinking, confidence, and persuasive communication skills through debate tournaments and leadership mentoring."
  },
  {
    front: "assets/school/ptsa.png",
    name: "Community Service",
    role: "PTSA Volunteer Lead",
    back: "Organizing drives, fundraisers, and social impact events with Meyzeek’s PTSA to serve the wider Louisville community."
  },
  {
    front: "assets/school/media_interview.png",
    name: "Student Leadership",
    role: "Ambassadors & Spokespersons",
    back: "Representing Meyzeek during school events, interviews, and community outreach — embodying leadership in action."
  }
];

// --- DEBATE RESULTS (with photos) ---
const DEBATE = [
  {
    year: 2025,
    event: "Wyatt Debate League — Nov, 2025",
    level: "League",
    place: "2nd PLACE overall",
    speaker: "",
    notes: "Team trophy; multiple medalists.",
    img: "assets/school/debate-2025-11.jpg",
    alt: "Meyzeek debate team posing with trophies at Wyatt Debate League, Nov 2025"
  },
  {
    year: 2025,
    event: "Wyatt Debate League — Oct, 2025",
    level: "League",
    place: "—",
    speaker: "",
    notes: "Strong showing across rounds; multiple individual awards.",
    img: "assets/school/debate-2025-10.jpg",
    alt: "Meyzeek debate team group photo at Wyatt Debate League, Oct 2025"
  },
  {
    year: 2025,
    event: "Wyatt Debate League — Sept, 2025",
    level: "League",
    place: "2nd PLACE overall",
    speaker: "",
    notes: "Early-season success; podium finish.",
    img: "assets/school/debate-2025-09.jpg",
    alt: "Meyzeek debate team at Wyatt Debate League, Sept 2025"
  }
];


// === ARTS & CREATIVITY ===
const ARTS = [
  {
    img: "assets/school/kuna_celebration.jpg",
    title: "KUNA Celebration",
    caption: "Cultural Leadership Event",
    body: "Students engage in Kentucky United Nations Assembly — embracing global awareness and diplomacy through performance and debate."
  },
  {
    img: "assets/school/yearbook_poster.jpg",
    title: "Creative Design Team",
    caption: "Yearbook & Media Arts",
    body: "Meyzeek’s design students craft the yearbook with creativity and digital editing skills, capturing the school’s legacy and memories."
  }
];

// === VOICES OF MEYZEEK ===
const STORIES = [
  { avatar: "assets/school/science_olympiad_2.jpeg", title: "STEM Mentor", text: "Meyzeek fosters curiosity and collaboration — every project teaches teamwork and leadership." },
  { avatar: "assets/school/math_class.png", title: "Student Innovator", text: "I learned to apply science and math in ways that impact my community and inspire others." },
  { avatar: "assets/school/governors_cup_car.jpeg", title: "Parent Volunteer", text: "Supporting these amazing students is an honor — they truly represent Meyzeek’s excellence." }
];


const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function renderTimeline() {
  const yearSlider = $('#yearSlider');
  const yearLabel = $('#yearLabel');
  const eventList = $('#events');
  const timelineTrack = document.createElement('div');
  timelineTrack.className = 'timeline-track';
  yearSlider.parentElement.insertBefore(timelineTrack, yearSlider.nextSibling);

  // Setup
  yearSlider.max = TIMELINE.length - 1;

  const setYear = (index) => {
    const item = TIMELINE[index];
    yearLabel.textContent = item.year;
    eventList.innerHTML = `<article class="card"><h3>${item.title}</h3><p>${item.text}</p></article>`;
    yearSlider.value = index;
    // Update bar position
    timelineTrack.style.setProperty('--fill', `${(index / (TIMELINE.length - 1)) * 100}%`);
  };

  // Native input drag
  yearSlider.addEventListener('input', (e) => setYear(e.target.value));

  // --- Custom click & drag anywhere on the bar ---
  let isDragging = false;
  const updateFromClientX = (clientX) => {
    const rect = yearSlider.getBoundingClientRect();
    const percentage = Math.min(Math.max(0, (clientX - rect.left) / rect.width), 1);
    const newIndex = Math.round(percentage * (TIMELINE.length - 1));
    setYear(newIndex);
  };

  yearSlider.addEventListener('mousedown', (e) => { isDragging = true; updateFromClientX(e.clientX); });
  yearSlider.addEventListener('mousemove', (e) => { if (isDragging) updateFromClientX(e.clientX); });
  window.addEventListener('mouseup', () => (isDragging = false));

  // Touch support
  yearSlider.addEventListener('touchstart', (e) => { isDragging = true; updateFromClientX(e.touches[0].clientX); });
  yearSlider.addEventListener('touchmove', (e) => { if (isDragging) updateFromClientX(e.touches[0].clientX); });
  window.addEventListener('touchend', () => (isDragging = false));

  // Initial state
  setYear(0);
}

function renderProjects() {
  const grid = $('#innovationGrid');
  grid.innerHTML = PROJECTS.map((p,i)=>`
    <figure class="card" role="listitem">
      <img src="${p.img}" alt="${p.title}">
      <figcaption><strong>${p.title}</strong><br><span>${p.caption}</span></figcaption>
      <button class="btn" data-modal="proj-${i}">Learn more</button>
    </figure>`).join('');
}

function renderLeaders() {
  const grid = $('#leaderCards');
  grid.innerHTML = LEADERS.map(l=>`
    <div class="flip card" role="listitem">
      <div class="flip-inner">
        <div class="flip-face"><img src="${l.front}" alt="${l.name}"><div style="padding:10px"><strong>${l.name}</strong><br><span>${l.role}</span></div></div>
        <div class="flip-face flip-back"><p>${l.back}</p></div>
      </div>
    </div>`).join('');
}

function renderDebate(){
  const grid = document.getElementById('debateGrid');
  const filters = document.getElementById('debateFilters');

  // Build year list (desc)
  const years = [...new Set(DEBATE.map(d=>d.year))].sort((a,b)=>b-a);
  let activeYear = years[0]; // most recent

  // Draw chips
  filters.innerHTML = years.map(y =>
    `<button class="debate-chip" role="button" aria-pressed="${y===activeYear}" data-year="${y}">${y}</button>`
  ).join('') +
  `<button class="debate-chip" role="button" aria-pressed="false" data-year="all">All</button>`;

  function card(d){
    const badges = [
      `<span class="debate-badge">${d.year}</span>`,
      d.level ? `<span class="debate-badge">${d.level}</span>` : "",
      d.place && d.place !== "—" ? `<span class="debate-badge">${d.place}</span>` : ""
    ].join("");

    const img = d.img ? `<img class="debate-photo" src="${d.img}" alt="${d.alt||d.event}" loading="lazy">` : "";

    return `
      <article class="card" role="listitem">
        <div class="debate-card">
          <div class="debate-info">
            <h3 style="margin:.2em 0">${d.event}</h3>
            <div class="debate-meta">${badges}</div>
            ${d.notes ? `<p class="debate-meta">${d.notes}</p>` : ""}
          </div>
          ${img}
        </div>
      </article>
    `;
  }

  function paint(){
    const items = (activeYear==='all') ? DEBATE : DEBATE.filter(d=>d.year===activeYear);
    grid.innerHTML = items.map(card).join('');
  }

  filters.addEventListener('click', (e)=>{
    const chip = e.target.closest('.debate-chip');
    if(!chip) return;
    activeYear = chip.dataset.year === 'all' ? 'all' : parseInt(chip.dataset.year,10);
    [...filters.querySelectorAll('.debate-chip')].forEach(b => b.setAttribute('aria-pressed', String(b===chip)));
    paint();
  });

  paint();
}



function renderArts() {
  const grid = $('#artsGrid');
  grid.innerHTML = ARTS.map((a,i)=>`
    <figure class="card" role="listitem">
      <img src="${a.img}" alt="${a.title}">
      <figcaption><strong>${a.title}</strong><br><span>${a.caption}</span></figcaption>
      <button class="btn" data-modal="arts-${i}">View</button>
    </figure>`).join('');
}

function renderStories() {
  const wall = $('#storyWall');
  wall.innerHTML = STORIES.map((s,i)=>`
    <article class="card" role="listitem">
      <img src="${s.avatar}" alt="${s.title}">
      <h3>${s.title}</h3>
      <p>${s.text}</p>
    </article>`).join('');
}

// === Modal Lightbox ===
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
document.getElementById('modalClose').addEventListener('click', ()=> modal.close());

function mountModalHandlers() {
  document.body.addEventListener('click', e => {
    const trigger = e.target.closest('[data-modal]');
    if(!trigger) return;
    const id = trigger.getAttribute('data-modal');
    const [type, idx] = id.split('-');
    let data;
    if(type==='proj'){ data = PROJECTS[+idx]; }
    if(type==='arts'){ data = ARTS[+idx]; }
    if(!data) return;
    modalContent.innerHTML = `
      <div class="card" style="border:none">
        <h2 style="margin:0 0 6px">${data.title}</h2>
        <img src="${data.img}" alt="${data.title}">
        <p style="margin-top:8px">${data.body}</p>
      </div>`;
    modal.showModal();
  });
}

// === Menu Toggle + Footer Year ===
(function(){
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('menu');
  toggle.addEventListener('click', ()=>{
    const open = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('yearNow').textContent = new Date().getFullYear();
})();

// --- Smart "More" menu packing ---
(function smartNav(){
  const menu = document.getElementById('menu');
  const moreItem = document.getElementById('moreItem');
  if(!menu || !moreItem) return;
  const moreMenu = document.getElementById('moreMenu');
  const moreBtn  = moreItem.querySelector('.more-btn');

  // Items we can move in/out (exclude the "More" bucket)
  const movable = () => Array.from(menu.children).filter(li => li !== moreItem);

  function pack() {
    // Reset: move everything back from More to main
    while (moreMenu.firstChild) menu.insertBefore(moreMenu.firstChild, moreItem);

    // If on mobile hamburger, skip packing
    if (window.matchMedia('(max-width: 900px)').matches) {
      moreItem.hidden = true;
      moreMenu.classList.remove('show');
      moreBtn.setAttribute('aria-expanded','false');
      return;
    }

    // Measure and move from the end until it fits
    let available = menu.clientWidth - (moreItem.offsetWidth + 12);
    const items = movable();

    let overflow = false;
    const totalWidth = items.reduce((w, li) => w + li.offsetWidth, 0);
    if (totalWidth > available) overflow = true;

    // Move from the end until it fits
    let i = items.length - 1;
    while (i >= 0 && (Array.from(movable()).reduce((w, li) => w + li.offsetWidth, 0) > available)) {
      const li = movable()[i];
      if (!li) break;
      moreMenu.insertBefore(li, moreMenu.firstChild);
      i--;
    }

    moreItem.hidden = !overflow && moreMenu.children.length === 0;
  }

  // Toggle dropdown
  moreBtn.addEventListener('click', () => {
    const open = moreMenu.classList.toggle('show');
    moreBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!moreItem.contains(e.target)) {
      moreMenu.classList.remove('show');
      moreBtn.setAttribute('aria-expanded','false');
    }
  });

  // Recalculate on load, fonts ready, resize
  window.addEventListener('load', pack);
  document.fonts && document.fonts.ready.then(pack);
  window.addEventListener('resize', () => { requestAnimationFrame(pack); });

  pack();
})();


// === Initialize ===
renderTimeline();
renderProjects();
renderLeaders();
renderDebate(); 
renderArts();
renderStories();
mountModalHandlers();
