// numéro de la bonne réponse de chaque question (on commence à 0)
var reponses = [0, 1, 2, 2, 1, 2, 1, 0, 2, 0, 2, 0];

function corriger() {
  var formulaire = document.getElementById("quiz");
  var score = 0;

  for (var i = 0; i < reponses.length; i++) {
    var bloc = document.getElementById("bloc" + i);

    if (formulaire["q" + i][reponses[i]].checked) {
      score++;
      bloc.style.backgroundColor = "lightgreen";
    } else {
      bloc.style.backgroundColor = "pink";
    }
  }

  document.getElementById("resultat").textContent = "Votre note : " + score + " / " + reponses.length;
}

function effacer() {
  for (var i = 0; i < reponses.length; i++) {
    document.getElementById("bloc" + i).style.backgroundColor = "white";
  }
  document.getElementById("resultat").textContent = "";
}
