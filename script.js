const form = document.getElementById("form");


function verificarNumeros(numero1,numero2){
    let num1 = numero1
    let num2 = numero2
    if(num1 > num2){
        return true
    }
    if(num1 < num2){
        return false
    }
    if(num1 === num2){
        return null
    }
}

form.addEventListener("submit", function(event){
    event.preventDefault();
    let numero1 = parseFloat(document.getElementById("numero1").value)
    let numero2 = parseFloat(document.getElementById("numero2").value)
    let result = verificarNumeros(numero1,numero2);

    let p = document.getElementById("resultado")
    if(result === true){
        p.innerHTML = `Numero <b>${numero1}</b> maior que numero <b>${numero2}</b>`
        p.style.display = "block";
        document.getElementById("numero1").value = "";
        document.getElementById("numero2").value = "";
        p.style.backgroundColor = "rgb(9, 151, 11)";
    }
    if(result === false){
        p.innerHTML = `Numero <b>${numero1}</b> menor que numero <b>${numero2}</b>`
        p.style.display = "block";
        document.getElementById("numero1").value = "";
        document.getElementById("numero2").value = "";
        p.style.backgroundColor = "rgb(255, 0, 0)";
    }
    if(result === null){
        p.innerHTML = `Numero <b>${numero1}</b> é igual a numero <b>${numero2}</b>`
        p.style.display = "block";
        document.getElementById("numero1").value = "";
        document.getElementById("numero2").value = "";
        p.style.backgroundColor = "rgb(255, 0, 0)";
    }
});