//? Масив - це структура даних для зберігання і змінення набy індексованих значень.
//? Indexation starts from 0


const filtersOfProducts = ["Clothes", "Food", "Everydays items", "Accessories", "Toys"];
const getFilter = filtersOfProducts[1]
console.log(getFilter);

const cart = [];

car.push("Yabluchko");
console.log(cart);

const cartOfProducts = ["yabluko", "shinka", "kovbasa", "shashlik", "tsukerki"];
cartOfProducts [2] = "kiwi";
console.log(cartOfProducts);


console.log(cartOfProducts.length);
cartOfProducts.length = 6;
console.log(cartOfProducts);


const clients = ["Kayla", "Adam", "Mariee", "Felix", "John"];

for(let index = 0; index < clients.length; index++) {
    console.log(clients[index]);
}


const numbers = [];

for(let i = 0; i <= 50; i++ ) {
    numbers.push(`client-${i}`);
}

console.log(numbers);


const clients2 = ["Kayla", "Adam", "Mariee", "Felix", "John"];

for(const client of clients2) {
    console.log(client);
}


const sentences = "There is no death, only a change of worlds";

for(const letter of sentences) {
    console.log(letter);
}



const savedClients = ["Kayla", "Adam", "Mariee", "Felix", "John"];
const clientNameToFind = "Adam";
let message;

for (const client of savedClients) {
    if (client === clientNameToFind) {
    message = "Client with that name has been found!";
    break;
    }
    message = "Client with that name has not been found.";
}
console.log(message);

for(let index = 0; index < savedClients.length; index++) {
        if (savedClients[index] === clientNameToFind) {
    message = `Client with that name has been found with an index of ${index}!`;
    break;
    }
    message = "Client with that name has not been found.";
}
console.log(message);


const prices = [200, 700, 100, 532, 20, 34, 20.4, 60, 883];

const clientPrices = 100;

for (let i = 0; i < prices.length; i++) {
    if(prices[i] > clientPrices) {
        continue;
    }

    console.log(`Prices less than ${clientPrices}:`, prices[i]);
}


let matrix = [
    [23, 4, 1, 5], [6, 2, 87, 34]
];

let matrixSum = 0;

for (i = 0; i < matrix.length; i++) {
    console.log(matrix[i]);
    
    for (let n = 0; n < matrix[i].length; n++) {
    console.log(matrix[i] [n]);
}
}

console.log(matrixSum);