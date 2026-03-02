document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('calcBtn');
    const lhsInput = document.getElementById('Arg1');
    const rhsInput = document.getElementById('Arg2');
    const operator = document.getElementById('operation');
    const resultField = document.getElementById('result');

    if (!btn || !lhsInput || !rhsInput || !operator || !resultField) {
        console.error('Не найдены элементы на странице');
        return;
    }

    btn.addEventListener('click', calculate);

    function calculate() {
        const val1 = lhsInput.value.trim();
        const val2 = rhsInput.value.trim();
        const op = operator.value;

        if (val1 === '' || val2 === '') {
            alert('Введите числа в поля ввода!');
            return;
        }

        const num1 = parseFloat(val1.replace(',', '.'));
        const num2 = parseFloat(val2.replace(',', '.'));

        if (isNaN(num1) || isNaN(num2)) {
            alert('Некорректный формат числа!');
            return;
        }

        let result;

        try {
            switch (op) {
                case '+':
                    result = num1 + num2;
                    break;
                case '-':
                    result = num1 - num2;
                    break;
                case '*':
                    result = num1 * num2;
                    break;
                case '/':
                    if (num2 === 0) {
                        alert('Деление на ноль!');
                        return;
                    }
                    result = num1 / num2;
                    break;
                default:
                    alert('Недопустимая операция!');
                    return;
            }

            const formatted = parseFloat(result.toFixed(10));
            resultField.textContent = `${val1} ${op} ${val2} = ${formatted}`;

        } catch (e) {
            alert('Ошибка вычисления!');
        }
    }
});