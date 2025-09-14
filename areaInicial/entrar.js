document.getElementById("form").addEventListener("submit", function(event){
  event.preventDefault();

let usuario = document.getElementById("usuario").value.trim();
let senha = document.getElementById("senha").value.trim();

if(!usuario || !senha){
    alert("Preencha os campos!");
    return;
  }

 
let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

 
let usuarioValido = usuarios.find(u => 
    u.usuario.toLowerCase() === usuario.toLowerCase() && u.senha === senha
  );

if(usuarioValido){
    alert("Login realizado com sucesso!");

localStorage.setItem("usuarioLogado", JSON.stringify(usuarioValido));


window.location.href = "lista.html";

} else {
    alert("Usuário ou senha inválidos.");
  }
});
