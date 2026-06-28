function redirecionar(event) {
  event.preventDefault(); 

  const usuarioValor = document.getElementById("usuario").value.trim();
  const valorSenha = document.getElementById("senha").value.trim();
  const alerta = document.getElementById("alert");

  alerta.textContent = "";

  if (usuarioValor === "" || valorSenha === "") {
    alerta.textContent = "Preencha todos os campos.";
    return;
  }

  if (valorSenha.length < 8) {
    alerta.textContent = "Erro: Sua senha precisa conter pelo menos 8 caracteres!";
    return;
  }

  window.location.href = "dashboard.html";
}
