document.getElementById('calcular').addEventListener('click', function() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (!peso || !altura) {
    alert('Por favor, preencha peso e altura corretamente.');
    return;
  }

  const imc = peso / (altura * altura);
  const imcFixed = imc.toFixed(2);

  document.getElementById('resultadoImc').textContent = `Seu IMC é: ${imcFixed}`;

  let classificacao = '';

  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
  } else if (imc >= 18.5 && imc < 25) {
    classificacao = 'Peso normal';
  } else if (imc >= 25 && imc < 30) {
    classificacao = 'Sobrepeso';
  } else if (imc >= 30 && imc < 35) {
    classificacao = 'Obesidade grau I';
  } else if (imc >= 35 && imc < 40) {
    classificacao = 'Obesidade grau II';
  } else {
    classificacao = 'Obesidade grau III (mórbida)';
  }

  document.getElementById('classificacao').textContent = classificacao;
});
