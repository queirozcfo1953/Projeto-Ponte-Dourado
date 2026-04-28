    
    let cpf = document.getElementById('cpf');
    if(cpf){
        IMask(cpf, {mask:'000.000.000-00'});
    }

        let cnpj = document.getElementById('cnpj');
    if(cnpj){
        IMask(cnpj, {mask:'00.000.000/0000-00'});
    }


    
    
    function logar() {

            let usuario = document.getElementById('user').value;
            let senha = document.getElementById('senha').value;


            if (usuario === "" && senha === "") {
                alert("Digite Usuário e Senha")
            } else if
                ((usuario === "admin") && (senha === "admin")) {
                alert("Bem vindo à Nossa Página")
                window.location.href = "telaPrincipal.html"
                
            } else if
                ((usuario === "operacional") && (senha === "opec2026")) {
                alert("Bem vindo à Nossa Página")
                window.location.href = "telaPrincipalOpec.html"


            } else {



                alert("Usuário ou Senha Inválida")
            }
        }

function salvarprodutos() {
    alert('Cadastrado com sucesso!')
    window.location.reload();
}


function voltar(){
    window.location.href="telaPrincipal.html"
}

function sair(){
window.location.href="index.html"

}