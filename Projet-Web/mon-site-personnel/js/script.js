// boutons de la page d'accueil
function modeSombre() {
  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
}

function modeClair() {
  document.body.style.backgroundColor = "#fff4d6";
  document.body.style.color = "black";
}

// formulaire de contact
function verifier() {
  var nom = document.getElementById("nom").value;
  var message = document.getElementById("message").value;

  if (nom.length < 2) {
    alert("Veuillez saisir votre nom.");
    return false;
  }
  if (message.length < 10) {
    alert("Message trop court (10 caractères minimum).");
    return false;
  }
  return true;
}
