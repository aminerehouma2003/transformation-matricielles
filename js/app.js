// le menu est rempli à partir de cette liste
const TRANSFORMATIONS = {
  echelleHorizontale: { nom: "Échelle horizontale", parametres: ["k"], matrice: echelleHorizontale },
  echelleVerticale: { nom: "Échelle verticale", parametres: ["k"], matrice: echelleVerticale },
  translation: { nom: "Translation", parametres: ["a", "b"], matrice: translation },
  symetrieAbscisses: { nom: "Symétrie / axe des abscisses", parametres: [], matrice: symetrieAbscisses },
  symetrieOrdonnees: { nom: "Symétrie / axe des ordonnées", parametres: [], matrice: symetrieOrdonnees },
  rotation90: { nom: "Rotation 90°", parametres: [], matrice: rotation90 },
  rotation180: { nom: "Rotation 180°", parametres: [], matrice: rotation180 },
  rotation270: { nom: "Rotation 270°", parametres: [], matrice: rotation270 },
  homothetie: { nom: "Homothétie", parametres: ["k"], matrice: homothetie }
};

const EXEMPLES = {
  triangle: {
    points: "2 1\n4 1\n2 3",
    etapes: [["echelleHorizontale", 2], ["rotation90"], ["symetrieAbscisses"]]
  },
  quadrilatere: {
    points: "1 1\n5 1\n6 4\n2 4",
    etapes: [["homothetie", 0.5], ["symetrieOrdonnees"]]
  },
  rotationTranslation: {
    points: "2 1\n4 1\n2 3",
    etapes: [["rotation90"], ["translation", 3, -2]]
  }
};

const element = id => document.getElementById(id);
const arrondir = valeur => Number(valeur.toFixed(3));

let historique = [];

function lirePoints() {
  const lignes = element("points").value.split("\n").filter(ligne => ligne.trim() !== "");
  const points = lignes.map(ligne => {
    const nombres = ligne.replaceAll(",", ".").trim().split(/\s+/).map(Number);
    return nombres.length === 2 && nombres.every(Number.isFinite) ? { x: nombres[0], y: nombres[1] } : null;
  });
  return points.length >= 3 && !points.includes(null) ? points : null;
}

function ajouterTransformation(type, valeurs) {
  const { nom, parametres, matrice } = TRANSFORMATIONS[type];
  const details = parametres.map((p, i) => p + " = " + valeurs[i]).join(", ");
  historique.push({
    nom: details ? nom + " (" + details + ")" : nom,
    matrice: matrice(...valeurs)
  });
}

function appliquer() {
  const type = element("transformation").value;
  const valeurs = TRANSFORMATIONS[type].parametres.map(p => element(p).valueAsNumber);
  if (valeurs.some(Number.isNaN)) {
    element("erreur-parametre").textContent = "Entrez une valeur numérique pour chaque paramètre.";
    return;
  }
  element("erreur-parametre").textContent = "";
  ajouterTransformation(type, valeurs);
  afficher();
}

function reinitialiser() {
  historique = [];
  afficher();
}

function chargerExemple(nom) {
  element("points").value = EXEMPLES[nom].points;
  historique = [];
  EXEMPLES[nom].etapes.forEach(([type, ...valeurs]) => ajouterTransformation(type, valeurs));
  afficher();
}

function afficherParametres() {
  const { parametres } = TRANSFORMATIONS[element("transformation").value];
  ["k", "a", "b"].forEach(p => element("bloc-" + p).hidden = !parametres.includes(p));
}

function matriceEnHTML(M) {
  const lignes = M.map(ligne => "<tr>" + ligne.map(v => "<td>" + arrondir(v) + "</td>").join("") + "</tr>");
  return "<table class='matrice'>" + lignes.join("") + "</table>";
}

// recalcule tout à partir des points de départ
function afficher() {
  const M = composer(historique.map(etape => etape.matrice));
  const noms = historique.map((etape, i) => "T" + (i + 1)).reverse();

  element("historique").innerHTML = historique
    .map((etape, i) => "<li>T" + (i + 1) + " : " + etape.nom + matriceEnHTML(etape.matrice) + "</li>")
    .join("");
  element("formule").textContent = "M = " + (noms.join(" × ") || "I");
  element("matrice-composee").innerHTML = matriceEnHTML(M);

  const points = lirePoints();
  element("erreur-points").textContent = points ? "" : "Il faut au moins 3 points, un par ligne, au format : x y";
  if (!points) return;

  const images = points.map(p => transformerPoint(M, p));
  const canvas = element("repere");
  const limite = calculerLimite([...points, ...images]);
  dessinerRepere(canvas, limite);
  dessinerPolygone(canvas, limite, points, "#6b7280", "");
  if (historique.length > 0) {
    dessinerPolygone(canvas, limite, images, "#c2410c", "'");
  }

  element("coordonnees").innerHTML = points.map((p, i) =>
    "<tr><td>P" + (i + 1) + "</td><td>(" + arrondir(p.x) + " ; " + arrondir(p.y) + ")</td><td>(" +
    arrondir(images[i].x) + " ; " + arrondir(images[i].y) + ")</td></tr>").join("");
}

for (const type in TRANSFORMATIONS) {
  element("transformation").add(new Option(TRANSFORMATIONS[type].nom, type));
}

element("points").addEventListener("input", afficher);
element("transformation").addEventListener("change", afficherParametres);
element("appliquer").addEventListener("click", appliquer);
element("reinitialiser").addEventListener("click", reinitialiser);
document.querySelectorAll("[data-exemple]").forEach(bouton =>
  bouton.addEventListener("click", () => chargerExemple(bouton.dataset.exemple)));

afficherParametres();
afficher();
