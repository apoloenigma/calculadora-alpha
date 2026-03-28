function formatar(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function calc1() {
  let v = parseFloat(document.getElementById("valor1").value) || 0;
  let resultado = v * 1.6;

  document.getElementById("res1").innerText =
    "Resultado: " + formatar(resultado);
}

function calc2() {
  let v = parseFloat(document.getElementById("valor2").value) || 0;

  let com60 = v * 1.6;
  let mecanica = com60 * 0.15;
  let lucro = com60 - mecanica;

  document.getElementById("res2").innerHTML = `
    Valor Original: ${formatar(v)} <br>
    Valor com +60%: ${formatar(com60)} <hr>
    Valor a cobrar: ${formatar(com60)} <br>
    Mecânica Alpha: ${formatar(mecanica)} <br>
    Seu lucro: ${formatar(lucro)}
  `;
}