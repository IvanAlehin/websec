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

    const isInt1 = !val1.includes('.') && !val1.includes(',');
    const isInt2 = !val2.includes('.') && !val2.includes(',');

    let calcResult;
    
    try {
        if (isInt1 && isInt2) {
            const int_arg11 = BigInt(val1);
            const int_arg2 = BigInt(val2);
            
            switch(operator){
                case '+':
                    calcResult = int_arg11 + int_arg2;
                    break;
                case '-':
                    calcResult = int_arg11 - int_arg2;
                    break;
                case '*':
                    calcResult = int_arg11 * int_arg2;
                    break;
                case '/':
                    if (int_arg2 === 0n){
                        alert("Деление на ноль!");
                        return;
                    }
                    calcResult = int_arg11 / int_arg2;
                    break;
            }
            calcResult = calcResult.toString();
        } else {
            const float_arg1 = parseFloat(val1Normalized);
            const float_arg2 = parseFloat(val2Normalized);
            
            if (isNaN(float_arg1) || isNaN(float_arg2)){
                alert("Введите корректные числа!");
                return;
            }
            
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
                case '/':
                    if (float_arg2 === 0){
                        alert("Деление на ноль!");
                        return;
                    }
                    calcResult = float_arg1 / float_arg2;
                    break;
            }
        }
        
        resultField.textContent = val1 + ' ' + operator + ' ' + val2 + ' = ' + calcResult;
        
    } catch (e) {
        alert("Ошибка вычисления!");
    }
}