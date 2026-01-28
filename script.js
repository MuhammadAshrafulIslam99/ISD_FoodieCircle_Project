let qty = 1;
let price = 12.99;

function plus() {
  qty++;
  update();
}

function minus() {
  if (qty > 1) qty--;
  update();
}

function update() {
  document.getElementById("qty").innerText = qty;
  document.getElementById("subtotal").innerText = (qty * price).toFixed(2);
  document.getElementById("total").innerText = (qty * price + 2).toFixed(2);
}