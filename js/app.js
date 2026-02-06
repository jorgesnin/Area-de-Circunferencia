const diametro = prompt ("Ingrese el diámetro de la circunferencia");
const radio = diametro / 2;
const area = Math.PI*Math.pow(radio,2);

console.log (area);

window.alert (`El valor del área de la circunferencia para diámetro: ${diametro} es igual a: ${area}`);
resultado=document.querySelector("#resultado")
resultado.innerHTML= (`El valor del área de la circunferencia para diámetro: ${diametro} es igual a: ${area}`);