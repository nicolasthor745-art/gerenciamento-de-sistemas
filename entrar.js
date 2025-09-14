function acessarSistema(){
    event.preventDefault();

    let senha = document.getElementById('senha').value;
    let numeroMinimo = 8;


    if(senha.length < numeroMinimo){
        alert('a senha deve ter pelo menos 8 caracteres');
        return false;
    }else{
        window.location.href = 'lista.htm';
        return true;
    }

}