window.onload = function () {
    let a = '';
    let b = '';
    let selectedOperation = null;
    let memory = 0;

    const bgColors = ['#2b2b2b', '#1a3a5c', '#3c1a5c', '#1a5c3a', '#5c1a1a', '#5c4a1a'];
    const screenColors = [
        { bg: 'rgb(73, 73, 73)', fg: '#ffffff' },
        { bg: '#0a3d2a', fg: '#7fffd4' },
        { bg: '#3d0a0a', fg: '#ffb3b3' },
        { bg: '#0a0a3d', fg: '#b3c7ff' },
        { bg: '#3d3d0a', fg: '#ffffb3' },
        { bg: '#000000', fg: '#00ff00' }
    ];
    let bgIndex = 0;
    let screenIndex = 0;

    const outputElement = document.getElementById('result');


    function getCurrent() {
        return selectedOperation ? b : a;
    }
    function setCurrent(value) {
        if (selectedOperation) b = value; else a = value;
    }

    function factorial(n) {
        n = Number(n);
        if (isNaN(n) || n < 0 || !Number.isInteger(n)) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }

    function updateDisplay() {
        const current = getCurrent();
        outputElement.innerHTML = current === '' ? '0' : current;
    }

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if (digit !== '.' || (digit === '.' && !a.includes('.'))) {
                a += digit;
            }
        } else {
            if (digit !== '.' || (digit === '.' && !b.includes('.'))) {
                b += digit;
            }
        }
        updateDisplay();
    }

    document.querySelectorAll('[id^="btn_digit_"]').forEach(button => {
        button.onclick = function () {
            onDigitButtonClicked(button.innerHTML);
        };
    });

    document.getElementById('btn_op_000').onclick = function () {
        if (!selectedOperation) a += '000';
        else b += '000';
        updateDisplay();
    };

    document.getElementById('btn_op_sign').onclick = function () {
        const current = getCurrent();
        if (current === '' || current === '0') return;
        if (current.startsWith('-')) {
            setCurrent(current.slice(1));
        } else {
            setCurrent('-' + current);
        }
        updateDisplay();
    };


    document.getElementById('btn_op_percent').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const num = parseFloat(current);
        if (isNaN(num)) return;

        if (selectedOperation && a !== '' && b !== '') {
            const base = parseFloat(a);
            const percentValue = (base * num) / 100;
            b = percentValue.toString();
        } else {
            // Иначе просто делим на 100
            a = (num / 100).toString();
        }
        updateDisplay();
    };

    document.getElementById('btn_op_backspace').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        setCurrent(current.slice(0, -1));
        updateDisplay();
    };

    document.getElementById('btn_op_mult').onclick = function () {
        if (a === '') return;
        selectedOperation = 'x';
        b = '';
    };
    document.getElementById('btn_op_plus').onclick = function () {
        if (a === '') return;
        selectedOperation = '+';
        b = '';
    };
    document.getElementById('btn_op_minus').onclick = function () {
        if (a === '') return;
        selectedOperation = '-';
        b = '';
    };
    document.getElementById('btn_op_div').onclick = function () {
        if (a === '') return;
        selectedOperation = '/';
        b = '';
    };

    document.getElementById('btn_op_clear').onclick = function () {
        a = ''; b = ''; selectedOperation = '';
        outputElement.innerHTML = '0';
    };

    document.getElementById('btn_op_equal').onclick = function () {
        if (a === '' || b === '' || !selectedOperation) return;

        let result;
        const numA = parseFloat(a);
        const numB = parseFloat(b);

        switch (selectedOperation) {
            case 'x': result = numA * numB; break;
            case '+': result = numA + numB; break;
            case '-': result = numA - numB; break;
            case '/': result = numB === 0 ? 'Error' : numA / numB; break;
        }

        a = result.toString();
        b = '';
        selectedOperation = null;
        outputElement.innerHTML = a;
    };

    document.getElementById('btn_op_sqrt').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const num = parseFloat(current);
        if (isNaN(num) || num < 0) {
            outputElement.innerHTML = 'Error';
            return;
        }
        const result = Math.sqrt(num);
        setCurrent(result.toString());
        updateDisplay();
    };

    document.getElementById('btn_op_square').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const num = parseFloat(current);
        if (isNaN(num)) return;
        setCurrent((num * num).toString());
        updateDisplay();
    };

    document.getElementById('btn_op_factorial').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const result = factorial(current);
        if (isNaN(result)) {
            outputElement.innerHTML = 'Error';
            return;
        }
        setCurrent(result.toString());
        updateDisplay();
    };

    document.getElementById('btn_mem_plus').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const num = parseFloat(current);
        if (isNaN(num)) return;
        memory += num;
        outputElement.innerHTML = 'M = ' + memory;
    };

    document.getElementById('btn_mem_minus').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        const num = parseFloat(current);
        if (isNaN(num)) return;
        memory -= num;
        outputElement.innerHTML = 'M = ' + memory;
    };

    document.getElementById('btn_bg_color').onclick = function () {
        bgIndex = (bgIndex + 1) % bgColors.length;
        document.body.style.background = bgColors[bgIndex];
    };

    document.getElementById('btn_screen_color').onclick = function () {
        screenIndex = (screenIndex + 1) % screenColors.length;
        const scheme = screenColors[screenIndex];
        outputElement.style.background = scheme.bg;
        outputElement.style.color = scheme.fg;
    };
};