// Filtre de l'accueil. Les thèmes viennent de data-themes sur chaque projet, les technologies de ses étiquettes.
// Un clic sur un thème ou sur une étiquette n'affiche que les projets concernés.
const themes = ["Python", "SQL", "Pipelines", "LLM", "NLP", "Machine learning", "Computer vision", "Data visualisation"];
const barre = document.querySelector(".projets .mots");
if (barre) {
  const projets = [...document.querySelectorAll(".projet")].map(el => ({
    el, themes: el.dataset.themes.split("|"), outils: [...el.querySelectorAll(".outils li")].map(li => li.textContent) }));
  const porte = (p, mot) => !mot || (themes.includes(mot) ? p.themes : p.outils).includes(mot);
  let actif = null;
  const bouton = mot => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-pressed", String(mot === actif));
    b.textContent = mot || "Tous";
    b.addEventListener("click", () => { montrer(mot === actif ? null : mot); barre.querySelector("[aria-pressed=true]").focus({ preventScroll: true }); });
    return b;
  };
  const montrer = mot => {
    actif = mot;
    projets.forEach(p => p.el.hidden = !porte(p, mot));
    // une technologie choisie sur une carte s'ajoute au bout de la barre, le temps du filtre
    barre.replaceChildren(...[null, ...themes, ...(mot && !themes.includes(mot) ? [mot] : [])].map(bouton));
    document.querySelectorAll(".projet .outils button").forEach(b => b.classList.toggle("choisi", b.textContent === mot));
    document.querySelector("#compte").textContent = projets.filter(p => !p.el.hidden).length + " projets affichés";
  };
  document.querySelectorAll(".projet .outils li").forEach(li => {
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: li.textContent, title: "Voir les projets avec " + li.textContent });
    b.addEventListener("click", () => {
      montrer(b.textContent === actif ? null : b.textContent);
      if (barre.getBoundingClientRect().top < 0) document.querySelector("#projets").scrollIntoView();
    });
    li.replaceChildren(b);
  });
  montrer(null);
}
const copier = document.querySelector("#copier");
copier?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("yacine.fezoui2002@gmail.com"); copier.textContent = "Adresse copiée"; }
  catch { copier.textContent = "Sélectionnez l'adresse"; }
  setTimeout(() => copier.textContent = "Copier l'adresse", 2500);
});

// Images agrandissables : clic pour ouvrir, clic, bouton ou Échap pour fermer
const boite = document.querySelector("dialog");
document.querySelectorAll(".zoom").forEach(z => z.addEventListener("click", () => {
  const petite = z.querySelector("img"), grande = boite.querySelector("img");
  grande.src = petite.src; grande.alt = petite.alt;
  boite.showModal();
}));
boite?.addEventListener("click", () => boite.close());
