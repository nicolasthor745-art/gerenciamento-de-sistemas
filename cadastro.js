document.getElementById("form").addEventListener("submit", function(event){
event.preventDefault();

let usuario = document.getElementById("usuario").value.trim();
let senha = document.getElementById("senha").value.trim();

if(!usuario || !senha){
    alert("preencha os campos!");
    return false;
}

let usuarios = JSON.parse(localStorage.getItem("usuarios") || []);

if (usuarios.some(u => u.usuario.toLowerCase() === usuario.toLowerCase())){
    alert("usuario ja cadastrado");
    return;
}

usuarios.push({usuario, senha});

alert("cadastro realizado com sucesso!");

this.reset();

window.location.href = "entrar.html";
})