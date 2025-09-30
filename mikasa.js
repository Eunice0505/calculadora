
function calcular(){
    let num1=parseFloat(document.getElementById("num1").value);
    let num2=parseFloat(document.getElementById("num2").value);
    let operaci=document.getElementById("operacion").value;
    let resultado;

    if(isNaN(num1) || isNaN(num2)){
alert("ingresa numeros validos");
return;
    }
    switch(operaci){
        case"sumar":
        resultado=num1+num2;
        break;
        case"restar":
        resultado=num1-num2;
        break;
        case"multlipicacion":
        resultado=num1*num2;
        break;
        case"divicion":
        resultado=num1/num2;
        break;
    }
    document.getElementById("resultado").textContent=resultado;
}