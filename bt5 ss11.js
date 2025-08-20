let weight = prompt("Nhập cân nặng của bạn (kg):");
let height = prompt("Nhập chiều cao của bạn (m):");
weight = parseFloat(weight);
height = parseFloat(height);

if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
  alert("Vui lòng nhập cân nặng và chiều cao hợp lệ!");
} else {
  let bmi = weight / (height * height);
  let classification = "";
  if (bmi < 18.5) {
    classification = "Cân nặng thấp (gầy)";
  } else if (bmi < 23) {
    classification = "Bình thường";
  } else if (bmi < 25) {
    classification = "Tiền béo phì";
  } else if (bmi < 30) {
    classification = "Béo phì độ I";
  } else {
    classification = "Béo phì độ II trở lên";
  }
  alert(`Chỉ số BMI của bạn là: ${bmi.toFixed(2)}\nPhân loại: ${classification}`);
}