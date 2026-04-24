function verificarSenha() {
    let senha = document.getElementById("senha").value;

    let temMaiuscula = /[A-Z]/.test(senha);
    let temEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha);
    let tamanhoOk = senha.length >= 8;

    if (temMaiuscula && temEspecial && tamanhoOk) {
        document.getElementById("resultado").innerHTML =
            "Senha FORTE 💪";
    } else {
        document.getElementById("resultado").innerHTML =
            "Senha FRACA ⚠️";
    }
}