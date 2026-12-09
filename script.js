// Créer un mot de passe
function generer() {
  let lettres = "abcdefghijklmnopqrstuvwxyz";
  if (document.getElementById("maj").checked) lettres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (document.getElementById("chiffres").checked) lettres += "0123456789";
  if (document.getElementById("symboles").checked) lettres += "!@#$%&*";

  let longueur = document.getElementById("longueur").value;
  let mdp = "";
  for (let i = 0; i < longueur; i++) {
    mdp += lettres[Math.floor(Math.random() * lettres.length)];
  }
  document.getElementById("mdp").value = mdp;
}

// Copier le mot de passe
function copier() {
  navigator.clipboard.writeText(document.getElementById("mdp").value);
  alert("Copié !");
}
