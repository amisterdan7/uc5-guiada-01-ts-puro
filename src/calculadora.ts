
function calcularTotal(price: number, quantity: number): number {
    return price * quantity
}

const total: number = calcularTotal(25.9, 5)
console.log(`Total em estoque: R$ ${total}`) 