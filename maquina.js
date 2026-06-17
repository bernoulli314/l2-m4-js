let monedas = 3
let gemas = 5
let multiplicador = 2

console.log(monedas + gemas)
console.log(monedas - gemas)
console.log(monedas*gemas)
console.log(monedas/gemas)

let puntaje1 = monedas + gemas * multiplicador
console.log('Puntaje (sin paréntesis)', puntaje1)

let puntaje2 = (monedas + gemas)*multiplicador
console.log('Puntaje (con paréntesis)', puntaje2)

console.log('Resto del puntaje entre 2:',puntaje2%2)
