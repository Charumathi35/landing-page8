const groupCompanies = [
  { name: 'Limited', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  { name: 'Logistics', icon: '<path d="M10 17h4V5H2v12h3m1 0h4m5 0h4m-4 0v-4h4m-4 4h-4m-1-4h1m-1 0H7m0 0h1m2 0h2"/><rect x="2" y="5" width="12" height="12"/><path d="M14 12h8v5h-8z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>' },
  { name: 'Durapack', icon: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>' },
  { name: 'Asia', icon: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>' },
  { name: 'Production', icon: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>' },
  { name: 'Engineering', icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/>' },
  { name: 'Travel', icon: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>' },
  { name: 'Bluorb', icon: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l3 12"/><path d="M13 3l3 6-3 12"/><path d="M2 9h20"/>' },
  { name: 'Retreat', icon: '<path d="M12 10V2"/><path d="m4.93 10.93 1.41-1.41"/><path d="M2 18h20"/><path d="M19.07 10.93 17.66 9.52"/><path d="M15.91 5.41 14.5 4"/><path d="M8.09 5.41 9.5 4"/><path d="M22 10h-2"/><path d="M4 10H2"/><path d="M16 14a4 4 0 1 1-8 0"/>' },
  { name: 'Manufacturing', icon: '<path d="M17 11V4h3l2 5v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-5"/><path d="M13 14h2"/><path d="M21 17h-2"/><path d="M13 17h2"/><path d="M2 14v-2c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M6 10V8"/><path d="M8 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2"/><path d="m4 10 2-4 2 4M2 17h8"/><path d="M2 20h8"/>' }
];

const container = document.getElementById('hero-hub');
const svg = document.getElementById('network-svg');
const centralNode = document.getElementById('central-node');

const RX = 420; 
const RY = 420; 

function init() {
  createOuterNodes();
  const size = 2400; 
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  
  // Synchronized Loading Sequence
  setTimeout(() => {
    // 1. Show Hub and Lines at a time
    container.classList.add('ready');
    centralNode.classList.add('visible');
    drawConnections();
    
    setTimeout(() => {
      // 2. Randomly load side icons as usual
      loadNodesRandomly();
      animateDataParticles();
    }, 1000); // Wait for hub & lines to settle
  }, 300);
}

function createOuterNodes() {
  const isMobile = window.innerWidth <= 768;
  const currentRX = isMobile ? 550 : RX;
  const currentRY = isMobile ? 350 : RY;

  groupCompanies.forEach((company, index) => {
    const card = document.createElement('div');
    card.className = 'node-card';
    card.id = `node-${index}`;
    
    // Always use elliptical layout (preserving 3D on mobile now)
    const angle = (index / groupCompanies.length) * (2 * Math.PI) - (Math.PI / 2);
    const x = Math.cos(angle) * currentRX;
    const y = Math.sin(angle) * currentRY;
    
    card.style.left = `calc(50% + ${x}px - 50px)`; // -50 is half of 100
    card.style.top = `calc(50% + ${y}px - 50px)`;  // -50 is half of 100

    card.innerHTML = `
      <div class="node-face">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          ${company.icon}
        </svg>
      </div>
      <span class="company-label">${company.name}</span>
    `;

    card.addEventListener('mouseenter', () => activateLine(index));
    card.addEventListener('mouseleave', () => deactivateLine(index));

    container.appendChild(card);
  });
}

function loadNodesRandomly() {
  const cards = Array.from(document.querySelectorAll('.node-card'));
  const shuffled = cards.sort(() => Math.random() - 0.5);
  
  shuffled.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, i * 150);
  });
}

function drawConnections() {
  const isMobile = window.innerWidth <= 768;
  const currentRX = isMobile ? 550 : RX;
  const currentRY = isMobile ? 350 : RY;

  svg.innerHTML = ''; 
  const hubSize = 2400;
  const hubCenterX = hubSize / 2;
  const hubCenterY = hubSize / 2;

  groupCompanies.forEach((_, index) => {
    const angle = (index / groupCompanies.length) * (2 * Math.PI) - (Math.PI / 2);
    const x = Math.cos(angle) * currentRX * 2; 
    const y = Math.sin(angle) * currentRY * 2; 

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', hubCenterX);
    line.setAttribute('y1', hubCenterY);
    line.setAttribute('x2', hubCenterX + x / 2); 
    line.setAttribute('y2', hubCenterY + y / 2);
    line.setAttribute('class', 'connection-line');
    line.setAttribute('id', `line-${index}`);
    
    svg.appendChild(line);
  });
}

function animateDataParticles() {
  const isMobile = window.innerWidth <= 768;
  const currentRX = isMobile ? 550 : RX;
  const currentRY = isMobile ? 350 : RY;
  
  const hubSize = 2400;
  const hubCenterX = hubSize / 2;
  const hubCenterY = hubSize / 2;

  groupCompanies.forEach((_, index) => {
    const angle = (index / groupCompanies.length) * (2 * Math.PI) - (Math.PI / 2);
    const x = Math.cos(angle) * currentRX; 
    const y = Math.sin(angle) * currentRY; 

    setInterval(() => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', '4');
        circle.setAttribute('fill', '#fff');
        circle.setAttribute('style', 'filter: drop-shadow(0 0 8px #00e5ff)');
        svg.appendChild(circle);

        animateParticle(circle, hubCenterX, hubCenterY, hubCenterX + x, hubCenterY + y, 2500);
        
        setTimeout(() => circle.remove(), 2600);
    }, 4000 + Math.random() * 2000);
  });
}

function animateParticle(circle, x1, y1, x2, y2, duration) {
  let start = null;
  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = (timestamp - start) / duration;
    
    if (progress <= 1) {
      const currentX = x1 + (x2 - x1) * progress;
      const currentY = y1 + (y2 - y1) * progress;
      circle.setAttribute('cx', currentX);
      circle.setAttribute('cy', currentY);
      circle.setAttribute('opacity', 1 - Math.pow(progress - 0.5, 2) * 4);
      requestAnimationFrame(step);
    }
  }
  requestAnimationFrame(step);
}

function activateLine(index) {
  const line = document.getElementById(`line-${index}`);
  if (line) line.classList.add('active');
}

function deactivateLine(index) {
  const line = document.getElementById(`line-${index}`);
  if (line) line.classList.remove('active');
}

window.addEventListener('resize', () => {
  container.querySelectorAll('.node-card').forEach(n => n.remove());
  init();
});

init();
