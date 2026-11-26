const price = 250;
const quantityInput = document.getElementById("quantity");
const output = document.getElementById("output");

document.getElementById("billButton").addEventListener("click", function () {
  const quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity <= 0) {
    output.textContent = "Enter a valid positive whole quantity.";
    return;
  }
  //function-1
  const calculateAmount = (price, quantity) => price * quantity;
  //function -2
  const calculateDiscount = (amount) => (amount > 1000 ? 0.1 : 0.05);
  //function -3
  const getDiscount = (amount, discountRate) => amount * discountRate;
  //function-4
  const gstAmount = (discountedAmount) => discountedAmount * 0.18;
  //function -5
  const calcualteTotal = (discountedAmount, gst) => discountedAmount + gst;

  const amount = calculateAmount(price, quantity);
  const discountRate = calculateDiscount(amount);
  const discountedAmount = getDiscount(amount, discountRate);
  const amountDiscounted = amount - discountedAmount;
  const gst = gstAmount(amountDiscounted);
  const total = calcualteTotal(amountDiscounted, gst);

  output.textContent = `Amount: Rs.${amount.toFixed(2)} | Discount: Rs.${amountDiscounted.toFixed(2)} | GST: Rs.${gst.toFixed(2)} | Payable: Rs.${total.toFixed(2)}`;
});
