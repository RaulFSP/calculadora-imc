const form = document.getElementById("form-imc")
const imc = document.getElementById("show-imc")
const categoria = document.getElementById("show-categoria")
form.addEventListener("submit", (e) => {
    e.preventDefault()
    const peso = e.target.peso.value
    const altura = e.target.altura.value
    const valorImc = peso / (altura * altura)
    imc.innerText = valorImc.toFixed(2)
    categoria.innerText = getCategoria(valorImc)
})

function getCategoria(imc) {
    
        if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 24.9) {
        return "Peso normal";
    } else if (imc < 29.9) {
        return "Sobrepeso";
    } else if (imc < 34.9) {
        return "Obesidade Grau I";
    } else if (imc < 39.9) {
        return "Obesidade Grau II";
    } else {
        return "Obesidade Grau III";
    }
}