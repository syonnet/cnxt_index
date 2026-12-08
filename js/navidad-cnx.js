/**
 * CONEXPET — Script Navideño Temporal (Auto-desactivación el 3 de enero de 2027)
 */
document.addEventListener('DOMContentLoaded', () => {
  // Desactivar automáticamente después del 3 de enero de 2027
  const now = new Date();
  const expirationDate = new Date(2027, 0, 4, 0, 0, 0);
  if (now >= expirationDate) return;

  // 1. Focos de colores en la barra del carrito / navbar
  const navbar = document.querySelector('header');
  if (navbar) {
    const lightsBar = document.createElement('div');
    lightsBar.className = 'cnx-xmas-lights';
    lightsBar.setAttribute('aria-hidden', 'true');
    const bulbCount = window.innerWidth < 640 ? 18 : 36;
    for (let i = 0; i < bulbCount; i++) {
      const bulb = document.createElement('span');
      bulb.className = 'cnx-xmas-bulb';
      lightsBar.appendChild(bulb);
    }
    navbar.appendChild(lightsBar);

    // 1b. Gorro navideño en el logo de CONEXPET
    const logoLink = navbar.querySelector('a[href="index.html"], a[href="./"], a[href="/"]');
    if (logoLink) {
      logoLink.style.position = 'relative';
      const hat = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      hat.setAttribute('viewBox', '0 0 64 64');
      hat.setAttribute('class', 'cnx-xmas-hat');
      hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML = `
        <path d="M12 42 C14 20, 34 8, 52 16 C42 22, 42 32, 46 42 Z" fill="#D91E18"/>
        <rect x="8" y="40" width="42" height="10" rx="5" fill="#F9FAFB"/>
        <circle cx="53" cy="16" r="6" fill="#FFFFFF"/>
      `;
      logoLink.appendChild(hat);
    }
  }

  // 1c. Copos de nieve sutiles
  const snowWrap = document.createElement('div');
  snowWrap.className = 'cnx-xmas-snow';
  snowWrap.setAttribute('aria-hidden', 'true');
  const flakeCount = window.innerWidth < 640 ? 18 : 32;
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement('span');
    flake.className = 'cnx-xmas-flake';
    flake.textContent = i % 3 === 0 ? '❄' : '•';
    flake.style.left = `${(Math.random() * 98).toFixed(1)}%`;
    flake.style.fontSize = i % 3 === 0 ? `${10 + Math.random() * 8}px` : `${6 + Math.random() * 6}px`;
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    snowWrap.appendChild(flake);
  }
  document.body.appendChild(snowWrap);

  // 2. Tarjeta Flotante de Saludo Institucional (cerrable por sesión)
  if (sessionStorage.getItem('cnx_navidad_closed') === '1') return;

  const card = document.createElement('aside');
  card.id = 'cnx-navidad-card';
  card.className = 'cnx-xmas-card';
  card.setAttribute('aria-label', 'Saludo Navideño CONEXPET');
  card.innerHTML = `
    <div class="cnx-xmas-card-top-bar"></div>
    <div class="cnx-xmas-card-body">
      <button type="button" class="cnx-xmas-close" aria-label="Cerrar saludo navideño" title="Cerrar">&times;</button>
      <img src="images/navidad-arbol.jpg" alt="Árbol de Navidad CONEXPET" class="cnx-xmas-tree-img" loading="lazy">
      <div style="padding-right: 14px;">
        <p style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:0.08em;color:#D4AF37;text-transform:uppercase;">
          Felices Fiestas · CONEXPET
        </p>
        <p style="margin:0 0 5px;font-size:13.5px;font-weight:700;line-height:1.25;color:#ffffff;">
          ¡Gracias por confiar en nosotros!
        </p>
        <p style="margin:0;font-size:11.5px;line-height:1.4;color:#d1d5db;">
          Que esta Navidad y el 2027 traigan éxito y seguridad en cada ruta. Operativos 24/7.
        </p>
      </div>
    </div>
  `;

  document.body.appendChild(card);

  const closeBtn = card.querySelector('.cnx-xmas-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      sessionStorage.setItem('cnx_navidad_closed', '1');
      card.remove();
    });
  }
});
