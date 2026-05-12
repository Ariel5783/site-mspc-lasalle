document.addEventListener('DOMContentLoaded', function () {
  // Animation d'apparition des cartes
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.level-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity .6s ease, transform .6s ease';
    obs.observe(card);
  });

  // Footer unifié et élégant
  const footerHtml = `
    <div class="footer-container">
      <div class="footer-main">
        <p class="footer-copyright">© 2025–2026 <strong>Eric MORMIN</strong> — Tous droits réservés</p>
        <p class="footer-editor">
          Édité par <strong>EKM Conseils</strong> 
          (<a href="https://www.ekmconseils.eu" target="_blank" rel="noopener">www.ekmconseils.eu</a>)
        </p>
      </div>
      <div class="footer-secondary">
        <p class="footer-institution">
          Ressource pédagogique réalisée pour <strong>La Salle Saint-Nicolas</strong>, Issy-les-Moulineaux
        </p>
        <p class="footer-program">Bac Pro MSPC — Co-intervention Français & Mathématiques</p>
      </div>
    </div>
  `;

  // Suppression des doublons de footer
  let nodes = document.querySelectorAll('footer, .main-footer, .footer, .site-footer, [role="contentinfo"]');
  if (nodes.length > 1) {
    nodes.forEach((n, i) => { if (i > 0) n.remove(); });
    nodes = [nodes[0]];
  }
  
  // Création si absent
  if (nodes.length === 0) {
    const f = document.createElement('footer');
    f.className = 'main-footer';
    document.body.appendChild(f);
    nodes = [f];
  }
  
  const footer = nodes[0];
  footer.classList.add('main-footer');
  footer.innerHTML = footerHtml;
});
