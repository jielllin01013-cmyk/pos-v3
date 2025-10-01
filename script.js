const products = [
  { code: "M01", name: "花椰菜", price: 20, stock: 20 },
  { code: "M02", name: "玉米", price: 20, stock: 20 },
  { code: "M03", name: "苦瓜", price: 20, stock: 20 },
  { code: "M04", name: "小白菜", price: 20, stock: 20 },
  { code: "M05", name: "番茄", price: 20, stock: 20 },
  { code: "S01", name: "雞塊", price: 20, stock: 15 },
  { code: "S02", name: "薯條", price: 20, stock: 15 },
  { code: "S03", name: "爆米花", price: 20, stock: 15 },
  { code: "D01", name: "1個冰塊", price: 0, stock: 50 },
  { code: "D02", name: "2個冰塊", price: 0, stock: 50 },
  { code: "A01", name: "三明治", price: 25, stock: 10 },
  { code: "A02", name: "餅乾", price: 15, stock: 20 },
  { code: "A03", name: "礦泉水", price: 20, stock: 30 },
  { code: "A04", name: "雞蛋", price: 10, stock: 30 },
  { code: "A05", name: "魚罐頭", price: 35, stock: 10 },
  { code: "F01", name: "香蕉", price: 15, stock: 20 },
  { code: "F02", name: "蘋果", price: 20, stock: 20 },
  { code: "F03", name: "草莓", price: 25, stock: 20 },
  { code: "F04", name: "橘子", price: 18, stock: 20 },
  { code: "F05", name: "葡萄", price: 30, stock: 20 },
  { code: "F06", name: "哈密瓜", price: 40, stock: 15 },
  { code: "T01", name: "冰淇淋", price: 30, stock: 15 },
];

let cart = [];
let discount = 0;

// 生成菜單
const menuDiv = document.getElementById("menu-list");
products.forEach(p => {
  let btn = document.createElement("button");
  btn.innerText = `${p.name} ($${p.price})`;
  btn.onclick = () => addToCart(p.code);
  menuDiv.appendChild(btn);
});

function addToCart(code) {
  const product = products.find(p => p.code === code);
  if (product.stock <= 0) {
    alert(`${product.name} 已售完`);
    return;
  }
  cart.push(product);
  product.stock--;
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";
  cart.forEach((item, i) => {
    let li = document.createElement("li");
    li.innerText = `${item.name} - $${item.price}`;
    list.appendChild(li);
  });

  let total = cart.reduce((sum, p) => sum + p.price, 0);
  total = total - discount;

  document.getElementById("total").innerText = `總價：$${total}`;
}

function applyDiscount() {
  const code = document.getElementById("discount-code").value;
  let total = cart.reduce((sum, p) => sum + p.price, 0);
  discount = 0;
  if (code === "CODE10") {
    discount = total * 0.1;
  } else if (code === "TAKE5") {
    discount = 5;
  } else if (total >= 100) {
    discount = total * 0.1;
  }
  renderCart();
}

function checkout() {
  let total = cart.reduce((sum, p) => sum + p.price, 0) - discount;
  if (cart.length === 0) return alert("購物車是空的");

  let receipt = document.getElementById("receipt");
  receipt.innerHTML = `
    <h3>收據</h3>
    <ul>${cart.map(p => `<li>${p.name} - $${p.price}</li>`).join("")}</ul>
    <p>折扣：$${discount.toFixed(2)}</p>
    <p>總價：$${total.toFixed(2)}</p>
    <p>付款完成 ✔</p>
  `;
  cart = [];
  discount = 0;
  renderCart();
}
