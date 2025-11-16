const amount = document.getElementById("billAmount");
const tipPercent = document.getElementById("tipPercentage");
const calculateBtn = document.getElementById("calculate");
const totalDisplay = document.getElementById("totalDisplay");

calculateBtn.addEventListener("click", function(){
    const billAmount = parseFloat(amount.value);
    const tipPercentValue = parseFloat(tipPercent.value) / 100;
    const totalBill = billAmount * tipPercentValue + billAmount;
    totalDisplay.value = totalBill.toFixed(2);
    totalDisplay.style.display = "inline";
});