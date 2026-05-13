
function logar () {
    email = document.getElementById('email').value;
    senha = document.getElementById('senha').value;

    console.log('teste')
    console.log(email)

    if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos e aceite os Termos de Privacidade.");
    } else {
         window.location.href = "telainicial.html";
    }
}