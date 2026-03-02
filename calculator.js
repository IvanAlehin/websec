document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('calcBtn');
    btn.addEventListener('click', calculate);
});

function calculate(){
    const lhsInput = document.getElementById("Arg1");
    const rhsInput = document.getElementById("Arg2");
    const operator = document.getElementById("operation").value;
    const resultField = document.getElementById("result");

    const val1 = lhsInput.value.trim();
    const val2 = rhsInput.value.trim();

    if (val1 === '' || val2 === ''){
        alert("Введите числа в поля ввода!");
        return;
    }

    const val1Normalized = val1.replace(',', '.');
    const val2Normalized = val2.replace(',', '.');

    const numberPattern = /^-?\d+(\.\d+)?$/;
    if (!numberPattern.test(val1Normalized) || !numberPattern.test(val2Normalized)){
        alert("Некорректный формат числа!");
        return;
    }

    const isInt1 = !val1.includes('.') && !val1.includes(',');
    const isInt2 = !val2.includes('.') && !val2.includes(',');

    let calcResult;
    
    try {
        if (operator === '/') {
            const float_arg1 = parseFloat(val1Normalized);
            const float_arg2 = parseFloat(val2Normalized);
            
            if (float_arg2 === 0){
                alert("Деление на ноль!");
                return;
            }
            
            calcResult = float_arg1 / float_arg2;
            calcResult = roundPrecision(calcResult);
            
        } else if (isInt1 && isInt2) {
            const int_arg1 = BigInt(val1);
            const int_arg2 = BigInt(val2);
            
            switch(operator){
                case '+':
                    calcResult = int_arg1 + int_arg2;
                    break;
                case '-':
                    calcResult = int_arg1 - int_arg2;
                    break;
                case '*':
                    calcResult = int_arg1 * int_arg2;
                    break;
            }
            calcResult = calcResult.toString();
        } else {
            const float_arg1 = parseFloat(val1Normalized);
            const float_arg2 = parseFloat(val2Normalized);
            
            switch(operator){
                case '+':
                    calcResult = float_arg1 + float_arg2;
                    break;
                case '-':
                    calcResult = float_arg1 - float_arg2;
                    break;
                case '*':
                    calcResult = float_arg1 * float_arg2;
                    break;
            }

            calcResult = roundPrecision(calcResult);
        }
        
        resultField.textContent = val1 + ' ' + operator + ' ' + val2 + ' = ' + calcResult;
        
    } catch (e) {
        alert("Ошибка вычисления!");
    }
}

function roundPrecision(num) {
    if (!isFinite(num)) {
        throw new Error("Результат слишком большой!");
    }

    const precision = 10000000000;
    let rounded = Math.round(num * precision) / precision;

    return parseFloat(rounded.toFixed(10)).toString();
}