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
  }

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
