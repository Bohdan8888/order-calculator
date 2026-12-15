const products = {
  laptop: 25000,
  phone: 15000,
  monitor: 8000,
};

const form = document.querySelector(".order-form");
const unitPrice = document.querySelector(".unit-price");
const subtotal = document.querySelector(".subtotal");
const discountAmount = document.querySelector(".discount-amount");
const totalPrice = document.querySelector(".total-price");

const changeFunction = () => {
  const formData = new FormData(form);
  const product = formData.get("product");
  const quantity = Number(formData.get("quantity"));
  const discount = Number(formData.get("discount"));

  const price = products[product];
  if (!validateOrder(product, quantity, discount)) return;
  const subtotalValue = Subtotal(price, quantity);
  const valueDiscount = Discount(subtotalValue, discount);
  const valueTotal = Total(subtotalValue, valueDiscount);

  renderOrderSummary(price, subtotalValue, valueDiscount, valueTotal);
};

form.addEventListener("input", changeFunction);

const Subtotal = (price, quantity) => {
  const totalPrice = price * quantity;
  return totalPrice;
};

const Discount = (price, discount) => {
  const sumDiscount = (price * discount) / 100;
  return sumDiscount;
};

const Total = (price, discount) => {
  const totalSumDiscount = price - discount;
  return totalSumDiscount;
};

const renderOrderSummary = (unitprice, subtotalprice, discount, total) => {
  unitPrice.textContent = `${unitprice.toLocaleString("uk-UA")} грн`;
  subtotal.textContent = `${subtotalprice.toLocaleString("uk-UA")} грн`;
  discountAmount.textContent = `${discount.toLocaleString("uk-UA")} грн`;
  totalPrice.textContent = `${total.toLocaleString("uk-UA")} грн`;
};
const validateOrder = (product, quantity, discount) => {
  if (!Object.hasOwn(products, product)) return false;
  if (!Number.isInteger(quantity) || quantity < 1) return false;
  if (discount < 0 || discount > 100 || Number.isNaN(discount)) return false;
  return true
};

changeFunction();
