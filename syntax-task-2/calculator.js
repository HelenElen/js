const readline = require("readline");

function startCalculator() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Калькулятор запущен (введите 'exit' для выхода)");

  rl.on("close", () => {
    console.log("Калькулятор завершен");
  });

  function askNumber(callback) {
    rl.question("Введите число: ", (val) => {
      if (val === "exit") {
        rl.close();
        return;
      }

      const num = Number(val);

      if (val.trim() === "" || !Number.isFinite(num)) {
        console.log("Некорректное значение");
        askNumber(callback);
      } else {
        callback(num);
      }
    });
  }

  function askOperator(callback) {
    const operations = ["+", "-", "/", "*"];

    rl.question("Введите оператор +, -, *, /: ", (operator) => {
      if (operator === "exit") {
        rl.close();
        return;
      }

      if (operations.includes(operator)) {
        callback(operator);
      } else {
        console.log("Неверный оператор");
        askOperator(callback);
      }
    });
  }

  function calculate(a) {
    askOperator((operator) => {
      askNumber(function handleNumber(b) {
        let result;

        switch (operator) {
          case "+":
            result = a + b;
            break;

          case "-":
            result = a - b;
            break;

          case "*":
            result = a * b;
            break;

          case "/":
            if (b === 0) {
              console.log("Деление на ноль");
              askNumber(handleNumber);
              return;
            }

            result = a / b;
            break;
        }

        result = Number(result.toFixed(5));

        console.log(`Результат: ${result}`);

        calculate(result);
      });
    });
  }

  askNumber((a) => {
    calculate(a);
  });
}

module.exports = startCalculator;
