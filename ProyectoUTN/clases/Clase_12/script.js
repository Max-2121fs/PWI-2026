//console.log('Hola desde Js')


/*Tipos de datos */


//String: Cadena de caracteres (texto)
/*Existe 2 tipos
    Strings numericos: 1, 1.1, -12 (transformables a numeros)
    Strings normales: no se pueden convertir a numero ej 'hola' */
'hola'
"hola"
'1'
"-1"

//Number: Numeros
5
-5
1.1
-1.1
NaN
//Booleanos: Verdadero o falso
true
false

//Null: Nulidad
null

//undefined: No definicion de un dato
undefined

/*typeof sirve para saber que tipo de dato es*/
/*
Constructores de datos 
*/

//String
/*console.log(typeof String(1))*/

//Number
/*console.log(typeof '1')
console.log(typeof Number('1'))*/
console.log(Number('hola'))

//boolean
/*
si un valor al transformarse en booleano da 
true: Es un valor truthy
false: es un valor falsy
0
''
null
undefined
NaN
*/



/*
Operaciones aritmeticas
*/
/*
EXCEPCION  DE NAN
Cualquier operacion con NaN da NaN
Es incomparable ni siquiera es igual a si mismo
*/
/*
CONCATENACION: + Es la union de los string
                Ocurre cuando al menos 1 dato de los operados sea string
                Si algun dato de la concatenacion No es string este dato se transforma implicitamente en string
                Toda concatenacion devuelve siempre un string


                Ej: 'hola' + ' '+ 'mundo' = 'Hola mundo'
                Ej: 0 + '' = '0'
                Ej: NaN + 'hola' = 'NaNhola
SUMA: +
    Es la suma de 2 numeros
    Ocurre cuando ninguno de los datos operados es string
    Si algun dato de la suma No es numerico ese dato se transforma e implicitamente numerico
    Toda suma devuelve un numero

    Ej true + null = Number(true) + Number(null) = 1 + 0 = 1
    Ej NaN + 1 = NaN

RESTA: -
Toda resta devuelve un numero
        Ej: '10' - 1 = 9

MULTIPLICACION *
Toda multiplicacion devuelve un numero
DIVISION /
Toda division devuelve un numero

*/
/*
Comparadores: Comparar 2 datos
siempre devuelve booleanos

Igualdad: 

Diferencia: !=

Estricta igualdad: ===
    Compara tipo de dato y valor

Estricta diferencia: !==

Mayor >
Menor <
Mayor o igual >=
Menor o igual <=

*/


/* OPERADORES LOGICOS 

NOT (!): Devuelve el valor booleano opuesto
    !true = false

OR (||): seleccciona entre 2 datos

        si el primer valor es truthy entonces devuelve el segundo
        sino el primero
        En OR para que devuelva verdadero al menos 1 de las condiciones debe cumplirse


        true || true = true
        true || false = true
        false || true = true
        false || false = false

AND(&&): 

        si el primer valor es truthy entonces devuelve el segundo sino el primero


        true && true = true
        true && false = false
        false && true = false
        false && false = false

*/

