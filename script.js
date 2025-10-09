document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Item added to cart!");
  });
});
const cartList = document.querySelector('#cart-items ul');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.parentElement.querySelector('h3').textContent;
    showPopup(name + ' has been added to cart!');
    // Add to cart list
    const li = document.createElement('li');
    li.textContent = name;
    cartList.appendChild(li);
  });
});
