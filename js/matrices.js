// matrices 3x3 (coordonnées homogènes) à cause de la translation
function echelleHorizontale(k) {
  return [
    [k, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
}

function echelleVerticale(k) {
  return [
    [1, 0, 0],
    [0, k, 0],
    [0, 0, 1]
  ];
}

function translation(a, b) {
  return [
    [1, 0, a],
    [0, 1, b],
    [0, 0, 1]
  ];
}

function symetrieAbscisses() {
  return [
    [1, 0, 0],
    [0, -1, 0],
    [0, 0, 1]
  ];
}

function symetrieOrdonnees() {
  return [
    [-1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
}

// rotations dans le sens antihoraire
function rotation90() {
  return [
    [0, -1, 0],
    [1, 0, 0],
    [0, 0, 1]
  ];
}

function rotation180() {
  return [
    [-1, 0, 0],
    [0, -1, 0],
    [0, 0, 1]
  ];
}

function rotation270() {
  return [
    [0, 1, 0],
    [-1, 0, 0],
    [0, 0, 1]
  ];
}

function homothetie(k) {
  return [
    [k, 0, 0],
    [0, k, 0],
    [0, 0, 1]
  ];
}

function identite() {
  return [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ];
}

// c[i][j] = somme des a[i][k] * b[k][j]
function multiplierMatrices(A, B) {
  const C = [];
  for (let i = 0; i < A.length; i++) {
    C[i] = [];
    for (let j = 0; j < B[0].length; j++) {
      C[i][j] = 0;
      for (let k = 0; k < B.length; k++) {
        C[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return C;
}

function multiplierMatriceVecteur(M, v) {
  const resultat = [];
  for (let i = 0; i < M.length; i++) {
    resultat[i] = 0;
    for (let k = 0; k < v.length; k++) {
      resultat[i] += M[i][k] * v[k];
    }
  }
  return resultat;
}

function composer(matrices) {
  let M = identite();
  for (const T of matrices) {
    // T à gauche car elle s'applique après les autres
    M = multiplierMatrices(T, M);
  }
  return M;
}

function transformerPoint(M, point) {
  // on ajoute le 1 des coordonnées homogènes
  const [x, y] = multiplierMatriceVecteur(M, [point.x, point.y, 1]);
  return { x, y };
}
