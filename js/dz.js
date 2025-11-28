const massive = [2, 45, 14];
massive[1] = 10;
console.log(massive);

/////


const array = ["if youre", "reading this", "youre the best teacher"];
array.push("in the whole world");
console.log(array);

////


const numberSumArray = [23, 38, 12];
let sum = 0;
for (let i = 0; i < numberSumArray.length; i++) {
    sum += numberSumArray[i];
}
console.log(sum);

/////


const logNumber = [3, 123, 58, 399, 1];
for(let i = 0; i < logNumber.length; i++) {
    console.log(logNumber[i]);
}

/////


const ftArray = ["America", "Car", "World", "Simple", "Sum", "Null"];
for(let i = 0; i <ftArray.length; i++) {
    if (ftArray[i].length >= 5) {
        console.log(ftArray[i]);
    }
}


//////


let numbersArray = [3, 7, 2, 9, 1, 8, 4, 6, 10, 5];
let max = numbersArray[0];
for (let i = 0; i < numbersArray.length; i++) {
    if (numbersArray[i] > max) {
        max = numbersArray[i];
    }
}

console.log(max);

//////


const evenNumbers = [4, 65, 23, 55, 12, 90, 52, 73, 26, 66];
for (let i = 0; i < evenNumbers.length; i++) {
    if (evenNumbers[i] % 2 === 0) {
        console.log(evenNumbers[i]);
    }
}