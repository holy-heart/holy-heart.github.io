/*
 * Portrait facultatif. Déposer une seule photo dans le dossier "photo".
 * Aucun formulaire ni transfert. Le navigateur lit uniquement les fichiers
 * relatifs à la page, dans le dossier où se trouve cette copie du site.
 */
(() => {
  const cadre = document.querySelector('.identite');
  const portrait = document.querySelector('#portrait');
  const extensions = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
  let position = 0;

  function essayer() {
    if (position === extensions.length) {
      portrait.remove();
      return;
    }
    portrait.src = 'photo/photo.' + extensions[position++];
  }

  portrait.addEventListener('load', () => {
    cadre.classList.add('avec-portrait');
    portrait.hidden = false;
  }, { once: true });
  portrait.addEventListener('error', essayer);
  essayer();
})();
