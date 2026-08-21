const RENDUS = {};

document.addEventListener('DOMContentLoaded', () => {
  const conteneur = document.getElementById('catalogue');

  CATALOGUE.forEach((media) => {
    const rendu = RENDUS[media.type];

    if (!rendu) {
      console.warn(`Aucun rendu défini pour le type « ${media.type} »`);
      return;
    }

    conteneur.insertAdjacentHTML('beforeend', rendu(media));
  });

  document.getElementById('compteur').textContent =
    `${CATALOGUE.length} média(s) au total.`;
});
