function calculateFactorial() {
    const number = parseInt(document.getElementById('number').value);
    const resultDiv = document.getElementById('result');

    if (isNaN(number) || number < 0) {
        resultDiv.innerHTML = 'Please enter a valid non-negative integer!';
        resultDiv.className = 'result error';
        resultDiv.style.display = 'block';
        return;
    }

    if (number > 20) {
        resultDiv.innerHTML = 'Please enter a number between 0 and 20 (factorial gets very large)!';
        resultDiv.className = 'result error';
        resultDiv.style.display = 'block';
        return;
    }

    let factorial = 1n; // Use BigInt for large numbers
    for (let i = 2; i <= number; i++) {
        factorial *= BigInt(i);
    }

    let calculation = '';
    if (number === 0 || number === 1) {
        calculation = `${number}! = 1`;
    } else {
        calculation = `${number}! = `;
        for (let i = number; i >= 1; i--) {
            calculation += i;
            if (i > 1) calculation += ' × ';
        }
        calculation += ` = ${factorial}`;
    }

    resultDiv.innerHTML = calculation;
    resultDiv.className = 'result success';
    resultDiv.style.display = 'block';
}