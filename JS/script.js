const txtn1 = document.getElementById("n1");
const txtop = document.getElementById("operador");
const txtn2 = document.getElementById("n2");
const btncalc = document.getElementById("calcular")
const presult = document.getElementById("resultado")

btncalc.addEventListener("click", function(event) {
    event.preventDefault();
    calcular();

});

function calcular(){
    const n1 = parseFloat(txtn1.value);
    const n2 = parseFloat(txtn2.value);
    const op = txtop.value.trim();

    if ((op === "+" || op === "-" || op === "*" || op === "/" ) && !isNaN(n1) && !isNaN(n2)){
        let resultado;
        switch(op) {
            case "+":
                resultado = n1 + n2;
                break;
            case "-":
                resultado = n1 - n2;
                break;
            case "*":
                resultado = n1 * n2;
                break;
            case "/":
                if (n2 !== 0) {
                    resultado = n1 / n2;
                }else {
                    presult.innerText = "No se puede dividir por cero"
                    presult.style.color = "red";
                    return;
                
                }
        
                break;

        }
        presult.innerText = "El resultado es = " + resultado;
        presult.style.color = "red";   
    

    }else {
        presult.innerText = "Resultado Imposible";
        presult.style.color = "red";
    }
}