function add(){
let input = document.querySelector(".input").value;
let output = document.querySelector(".outPut");
let text = input.trim();
if(text === ''){
    alert('digite uma tarefa!');
    return;
}

let task = document.createElement('div');
task.classList.add('task');

let texto = document.createElement('span');
texto.textContent = input;

let remove = document.createElement('button');
remove.textContent = '';

let edit = document.createElement('button');
edit.textContent = '';

remove.addEventListener('click', () => {
    output.removeChild(task);
});

texto.addEventListener('click', () => {
    task.classList.toggle('done');
});


edit.addEventListener('click', () => {
    let novoTexto = prompt("Editar tarefa:", texto.textContent);
    if (novoTexto !== null && novoTexto.trim() !== "") {
        texto.textContent = novoTexto.trim();
        }
    });

task.appendChild(texto);
task.appendChild(edit);
task.appendChild(remove);

output.appendChild(task);

input.value = '';
input.focus();
}
function limpar(){
    let output = document.querySelector(".outPut");
    output.innerHTML = "";
}