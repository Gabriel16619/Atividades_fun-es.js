//atividade 1

function calcularSub(){
    let v1 = parseFloat(document.getElementById("v1").value);
    let v2 = parseFloat(document.getElementById("v2").value);

    let subtracao = (v1 - v2);
    document.getElementById("resultado").innerHTML = subtracao.toFixed(1);
}
 function calcularSoma(){
    let v1 = parseFloat(document.getElementById("v1").value);
    let v2 = parseFloat(document.getElementById("v2").value);

    let soma = (v1 + v2);
    document.getElementById("resultado").innerHTML = soma.toFixed(0);
  
}
function calcularMult(){
    let v1 = parseFloat(document.getElementById("v1").value);
    let v2 = parseFloat(document.getElementById("v2").value);
    
    let multiplicacao = (v1 * v2);
    document.getElementById("resultado").innerHTML = multiplicacao.toFixed(0);

}
function calcularDiv(){
    let v1 = parseFloat(document.getElementById("v1").value);
    let v2 = parseFloat(document.getElementById("v2").value);

    let divisao = (v1 / v2);
    document.getElementById("resultado").innerHTML = divisao.toFixed(0);
}
__________________________________________________________________________________
//atividade 2

 