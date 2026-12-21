const imageHaut = document.querySelector("#haut");
const imageBas = document.querySelector("#bas");

const hauts = [
  "assets/drape.webp",
  "assets/ivoire.webp",
  "assets/cuir.webp",
  "assets/maille.webp"
];

const bas = [
  "assets/plis.webp",
  "assets/tailleur.webp",
  "assets/satin.webp",
  "assets/voile.webp"
];

// Chaque tableau a son propre index. La première pièce porte le numéro 0.
let indexHaut = 0;
let indexBas = 0;

const hautMoins = document.querySelector("#hautMoins");
const hautPlus = document.querySelector("#hautPlus");
const basMoins = document.querySelector("#basMoins");
const basPlus = document.querySelector("#basPlus");

hautMoins.onclick = () => changerHaut(-1);
hautPlus.onclick = () => changerHaut(1);
basMoins.onclick = () => changerBas(-1);
basPlus.onclick = () => changerBas(1);

function changerHaut(pas) {
  indexHaut += pas;
  if (indexHaut === hauts.length) indexHaut = 0;
  if (indexHaut < 0) indexHaut = hauts.length - 1;
  imageHaut.src = hauts[indexHaut];
  actualiser();
}

function changerBas(pas) {
  indexBas += pas;
  if (indexBas === bas.length) indexBas = 0;
  if (indexBas < 0) indexBas = bas.length - 1;
  imageBas.src = bas[indexBas];
  actualiser();
}

// Bonus. Retrouver les 16 tenues dans la grille.
const cabine = document.querySelector(".cabine");
const grille = document.querySelector("#grille");
const looks = document.querySelector("#looks");

function fermerGrille() {
  looks.hidden = true;
  cabine.hidden = false;
  grille.setAttribute("aria-expanded", "false");
  grille.setAttribute("aria-label", "Afficher les 16 tenues");
}

grille.addEventListener("click", () => {
  if (!looks.hidden) return fermerGrille();
  cabine.hidden = true;
  looks.hidden = false;
  grille.setAttribute("aria-expanded", "true");
  grille.setAttribute("aria-label", "Fermer la grille");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !looks.hidden) {
    fermerGrille();
    grille.focus();
  }
});

const nomsHauts = ["Haut drapé noir", "Top ivoire", "Veste en cuir", "Maille grise"];
const nomsBas = ["Jupe plissée et bottes", "Pantalon large", "Jupe en satin", "Jupe asymétrique"];

hauts.forEach((sourceHaut, i) => {
  bas.forEach((sourceBas, j) => {
    const choix = document.createElement("button");
    choix.setAttribute("aria-label", nomsHauts[i] + ", " + nomsBas[j]);
    choix.innerHTML = `<div class="avatar">
      <img src="${sourceBas}" alt="">
      <img src="${sourceHaut}" alt="">
    </div>`;
    choix.addEventListener("click", () => {
      indexHaut = i;
      indexBas = j;
      imageHaut.src = sourceHaut;
      imageBas.src = sourceBas;
      actualiser();
      fermerGrille();
      grille.focus();
    });
    looks.append(choix);
  });
});

// On synchronise les numéros et la description avec les images.
function actualiser() {
  const i = indexHaut;
  const j = indexBas;
  const numero = i * bas.length + j;
  const format = index => String(index + 1).padStart(2, "0");

  document.querySelector("#numero").textContent = format(numero);
  document.querySelector("#ref-haut").textContent = format(i);
  document.querySelector("#ref-bas").textContent = format(j);
  imageHaut.alt = nomsHauts[i];
  imageBas.alt = nomsBas[j];
  document.querySelector("#annonce").textContent = imageHaut.alt + ", " + imageBas.alt;
  looks.querySelector("[aria-current]")?.removeAttribute("aria-current");
  looks.children[numero].setAttribute("aria-current", "true");
}
actualiser();
