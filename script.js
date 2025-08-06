function calculate() {
  const val1 = document.getElementById("val1").value.trim();
  const val2 = document.getElementById("val2").value.trim();
  const operation = document.getElementById("operation").value;
  let result;

  // Validation
  if (isNaN(val1) || val1 === "" || val2 === "" || (operation !== "sqrt" && isNaN(val2))) {
    result = "Invalid input! Please enter numbers.";
  } else {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    switch (operation) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num2 === 0 ? "Error: Division by zero!" : num1 / num2;
        break;
      case "^":
        result = Math.pow(num1, num2);
        break;
      case "sqrt":
        result = num1 < 0 ? "Error: Negative root!" : Math.sqrt(num1);
        break;
      case "%":
        result = (num1 * num2) / 100;
        break;
      default:
        result = "Invalid operation!";
    }
  }

  document.getElementById("result").textContent = `Result: ${result}`;
}

// Display result
document.getElementById("result").innerText = `Result: result`;
document.getElementById("result").style.color = isNaN(result) ? "red" : "green";

// Add to history
if (!isNaN(result)) 
  history.push(`{val1} operation{val2} = result`);
  updateHistory();


function clearFields() {}
  document.getElementById("val1").value = "";
  document.getElementById("val2").value = "";
  document.getElementById("result").innerText = "";


function updateHistory() {}
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = history.map(item => `<li>{item}</li>`).join("");


function toggleTheme() {
  document.body.classList.toggle("dark");
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}