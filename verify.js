function validarLogin(event){
  event.preventDefault();
  
  const input = document.getElementById("senha");
  const valor = input.value.trim();
  
  if(valor.length === 0 || valor === ""){
    return;
  }
  if(valor.length < 8){
    document.getElementById("print").innerHTML = "Erro: Sua senha precisa ter pelo menos 8 caracteres";
  }else {
    window.location.href = "dashboard.html";
  }
}
