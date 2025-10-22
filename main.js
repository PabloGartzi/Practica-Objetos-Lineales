/*1. Crear un objeto Persona
Enunciado:
Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.*/
const persona = {
    nombre: "Pablo",
    edad: "23",
    ciudad: "Vitoria-gasteiz",
    };

function ej1(){
    console.log(persona.nombre);
    console.log(persona.edad);
    console.log(persona.ciudad);
}
ej1();

/*2. Modificar propiedades
Enunciado:
A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego, imprime el objeto actualizado en la consola.*/
function ej2(new_city, job){
    persona.ciudad = new_city;
    persona.trabajo = job;
    console.log(persona);
}
ej2("Donostia", "Informático");


/*3. Objeto Libro
Enunciado:
Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."*/
const libro = {
    titulo: "El señor de los anillos",
    autor: "J.R.R. Tolkien",
    añoPublicacion: "1955",
    resumen: () => console.log(`El libro '${libro.titulo}' fue escrito por ${libro.autor} en ${libro.añoPublicacion}`),
    };
libro.resumen();


/* 4. Array de objetos
Enunciado:
Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante. */
const estudiantes = [
    {
        nombre: "Pablo",
        edad: "23",
        notaFinal: "10",
    },
    {
        nombre: "Jorge",
        edad: "20",
        notaFinal: "7",
    },
    {
        nombre: "Pedro",
        edad: "30",
        notaFinal: "4",
    }]
function recorrerEstudiantes(){
    estudiantes.forEach((estudiante) => {
        console.log("NOMBRE: "+estudiante.nombre)
        console.log("NOTA: "+estudiante.notaFinal)})
}
recorrerEstudiantes();


/* 5. Método para calcular la edad
Enunciado:
Crea un objeto persona con las propiedades nombre, anioNacimiento, y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento. */
var fechaActual = new Date();
var año = fechaActual.getFullYear();
const Persona = {
    nombre: "Pablo",
    anioNacimiento: "2002",
    calcularEdad: () => console.log(`${Persona.nombre} tiene ${año - parseInt(Persona.anioNacimiento)} años`),
};
Persona.calcularEdad();

/* 6. Objeto Coche
Enunciado:
Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa.*/
const coche = {
    marca: "citroen",
    modelo: "C5",
    año: 2003,
    velocidadActual: 50,
    acelerar: () => {coche.velocidadActual = coche.velocidadActual + 10; console.log(coche.velocidadActual);},
    frenar: () => {
        if (coche.velocidadActual<= 10 ){
            coche.velocidadActual = "0";
        }
        else{
            coche.velocidadActual = coche.velocidadActual - 10;
        }
        console.log(coche.velocidadActual);
    },
};
coche.acelerar();
coche.frenar();

/* 7. Recorrer un objeto
Enunciado:
Crea un objeto producto con las propiedades nombre, precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores. */
const producto ={
    nombre: "Ordenador",
    precio: 700,
    cantidad: 5,
};
function recorrerProducto(){
    for(propiedad in producto){
        console.log(propiedad + ": " + producto[propiedad])
    }
}
recorrerProducto();


/* 8. Contar propiedades
Enunciado:
Crea un objeto animal con al menos cinco propiedades. Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto. */
const animal = {
    nombre:"Rodolfo",
    edad:10,
    cola: true,
    tamaño: "medio",
    color: "negro",
};
function contarPropiedades(){ //CON UN BUCLE
    let contador = 0;
    for(propiedad in animal){
        contador += 1
    }
    console.log(contador);
    return contador
}
contarPropiedades();

function contarPropiedades_v2(){ //SIN BUCLE
    console.log(Object.keys(animal).length);
    return Object.keys(animal).length;
}
contarPropiedades_v2();

/* 9. Objeto dentro de otro objeto
Enunciado:
Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal. Luego, accede a las propiedades del objeto anidado e imprímelas. */
const empresa = {
    nombre:"Robos SL",
    direccion:{
        calle:"Modulo 3",
        ciudad:"VillaCandado",
        codigoPostal:"09511",
    },
}
function imprimirDatos(){
    console.log("Calle:", empresa.direccion.calle);
    console.log("Ciudad:", empresa.direccion.ciudad);
    console.log("Código Postal:", empresa.direccion.codigoPostal);
}
imprimirDatos();

/* 10. Añadir métodos a objetos
Enunciado:
Crea un objeto cuentaBancaria con las propiedades titular, saldo. Añade métodos depositar y retirar que modifiquen el saldo según sea necesario. El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible. */
const cuentaBancaria = {
    titular:"Pablo",
    saldo:100000,
    depositar: (x) => {cuentaBancaria.saldo = cuentaBancaria.saldo + x; console.log(cuentaBancaria.saldo);},
    retirar: (x) => {
        if (cuentaBancaria.saldo<= x ){
            console.log("Estas pelao campeón. No tienes ni un chavo");
        }
        else{
            cuentaBancaria.saldo = cuentaBancaria.saldo - x;
        }
        console.log(cuentaBancaria.saldo);
    },
}
cuentaBancaria.depositar(100000);
cuentaBancaria.retirar(10000);