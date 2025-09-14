document.getElementById("form").addEventListener("submit", function(event){
  event.preventDefault();

  let usuario = document.getElementById("usuario").value.trim();
  let senha = document.getElementById("senha").value.trim();

  if(!usuario || !senha){
      alert("Preencha os campos!");
      return false;
  }

  if (!validar(senha)) {
      return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

  if (usuarios.some(u => u.usuario.toLowerCase() === usuario.toLowerCase())){
      alert("Usuário já cadastrado");
      return;
  }

  usuarios.push({usuario, senha});
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Cadastro realizado com sucesso!");
  event.target.reset();
  window.location.href = "entrar.html";
});

function validar(senha){
  if (!/[a-z]/g.test(senha)){
      alert("deve conter pelo menos uma letra minuscula");
      return false;
  }
  if (!/[A-Z]/g.test(senha)){
      alert("deve conter pelo menos uma letra maiuscula");
      return false;
  }
  if (!/[0-9]/g.test(senha)){
      alert("deve conter pelo menos um numero");
      return false;
  }
  alert("senha valida");
  return true;
}
