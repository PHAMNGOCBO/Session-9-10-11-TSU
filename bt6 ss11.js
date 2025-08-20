function calculate() {
  
  let a = prompt("Mời bạn nhập vào số a:");
  let b = prompt("Mời bạn nhập vào số b:");
  a = parseFloat(a);
  b = parseFloat(b);
  if (isNaN(a) || isNaN(b)) {
    alert("Vui lòng nhập số hợp lệ!");
    return;
  }
  let operator = prompt("Mời bạn nhập phép tính (+, -, *, /):");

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
        alert("Không thể chia cho 0!");
        return;
      }
      result = a / b;
      break;
    default:
      alert("Phép tính không hợp lệ!");
      return;
  }

  alert(`Kết quả của phép tính trên: ${a} ${operator} ${b} = ${result}`);
}