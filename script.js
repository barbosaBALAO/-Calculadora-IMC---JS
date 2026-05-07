function calcularIMC() {
  var peso = document.getElementById("peso").value;
  var altura = document.getElementById("altura").value;

  var imc = peso / (altura * altura);

  var classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  document.getElementById("resultado").innerHTML = "Seu IMC e: " + imc.toFixed(2) + " - " + classificacao;
}
