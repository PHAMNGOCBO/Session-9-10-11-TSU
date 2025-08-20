function checkLeapYear() {
  let year = Number(document.getElementById("year").value);
  let isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  document.getElementById("result").innerText = isLeap ? `${year} là năm nhuận.` : `${year} không phải là năm nhuận.`;
}