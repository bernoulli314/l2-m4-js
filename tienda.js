let nombre = 'maki'
let monedasDisponibles = 67

let churuPrecio = 10
let churuCantidad = 2

let catnipPrecio = 5
let catnipCantidad = 20

let collarPrecio = 20
let collarCantidad = 1

let churuSubtotal = churuCantidad * churuPrecio
let catnipSubtotal = catnipCantidad * catnipPrecio
let collarSubtotal = collarCantidad * collarPrecio

let total = churuSubtotal + catnipSubtotal + collarSubtotal

let totalConDescuento = 0.9*total

let saldoFinal = monedasDisponibles - totalConDescuento

let cadena = nombre.charAt(0) + nombre.length

console.log("===== TIENDA DEL ARCADE =====");

console.log("Cliente: " + nombre + " (código " + cadena + ")");

console.log("Churu   x" + churuCantidad + " = " + churuSubtotal + " monedas");
console.log("Catnip  x" + catnipCantidad + " = " + catnipSubtotal + " monedas");
console.log("Collar  x" + collarCantidad + " = " + collarSubtotal + " monedas");

console.log("-----------------------------");

console.log("Total:            " + total + " monedas");
console.log("Descuento (10%):  -" + (total * 0.10) + " monedas");
console.log("TOTAL A PAGAR:    " + totalConDescuento + " monedas");

console.log("Saldo restante:   " + saldoFinal + " monedas");

console.log("=============================");