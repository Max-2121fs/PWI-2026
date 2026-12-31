/*
Funciones nativas
Son funciones ya incorporadas por el lenguaje
Ej:
Bolean(1) => true
console.log('Hola mundo')
*/

/*
alert
Recibe un string y lo muestra como mensaje en un pop up
*/
//alert('Hola mundo')
/*
prompt
Recibe un string y abre un popup con este mensaje y un input para ingresar info
Retorna el resultado de lo que haya escrito el usuario siempre como string. Si el usuario da cancelar entonces retorna null
 */
/*let edad = prompt('Dime tu edad')

console.log("La edad del usuario es" + edad)
/*

let
    Pueden variar su valor
    No se puede tener dos variables con el mismo nombre

const
    No puede variar su valor
    Se usan para valores que no cambiaran a lo largo de la ejecucion del programa

*/
/*let vida = 100
vida = vida - 10

const PI = 3.14
const IVA = 21
const version = '1.0.0'
*/
/*
Bloques de codigo
Son bloques de codigo de JS que se ejecutaran, van entre llaves
*/
/*{
console.log("hola")
}
*/

/*let nombre = 'pepe'

if(nombre === 'pepe'){
    let nombre = 'sandia'
    console.log("da para comer" + nombre)
}

console.log(nombre)*/


/*
solicitar al usuario el precio, si el precio es mayor a 1 entonces decir cuanto costara ese precio con IVA
*/
/*let precio = prompt("ingresa el precio")


if(precio > 1){
    let iva = precio * 0.21
    let total = precio + iva
    alert("El precio total" + total)
}
else if(precio < 1){
    let precio
    alert("El precio es" + precio)
}*/

/*const IVA = 21

let precio = prompt("ingrese un precio")

if(precio > 1){
    let valor_iva = precio * (IVA / 100)
    alert ("El iva de $" + precio + 'es $' + valor_iva)
}*/

/*let numero = prompt("ingresa un numero del 1 al 7")

if(numero >=1 && numero <=7)
if(numero == 1){
    alert("Hoy es lunes")
}
else if(numero == 2){
    alert("hoy es martes")
}
else if(numero == 3){
    alert("hoy es miercoles")
}
else if(numero == 4){
    alert("hoy es jueves")
}
else if(numero == 5){
    alert("hoy es viernes")
}
else if(numero == 6){
    alert("hoy es sabado")
}
else if(numero == 7){
    alert("hoy es domingo")
}
else if(numero > 7){
    alert("Me pican los mosquitos")
}*/
/*
Funciones
Son un bloque de codigo parametrizable guardado en memoria

*/
// declaracion de una funcion

/*function sumar(a, b){
    console.log('Hago una suma')
    let suma = a + b
    console.log("la suma entre " + a + ' + ' + b + ' es ' + suma)
    return suma
}




// llamada o ivocacion
//la funcion es llamada a ejecutarse
let total = sumar(5,5)
console.log('guardo el resultado ' + total + ' en la DB')
sumar(5, 5) */




/*const IVA = 21
let precio = prompt("ingrese precio")

function calcularIva(precio){
let Iva = precio*21/100
return IVA
}
console.log('El IVA del ' + 'precio' + 'es' + IVA)*/

function calculariva(precio){
    let iva = precio*0.21
    return iva

}
console.log('El iva de $100 es $' + calculariva(100))