let number = 5674;

function getSumOfDigits(num) {
    return String(num)
        .split('')
        .reduce((sum, digit) => sum + Number(digit), 0);
}

console.log(getSumOfDigits(number)); 