
let cart = {};


const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
  button.addEventListener('click', function() {
    const item = this.getAttribute('data-item');
    const price = parseInt(this.getAttribute('data-price'));
    
    if (cart[item]) {
      // Remove from cart
      delete cart[item];
      this.textContent = 'Add';
      this.classList.remove('added');
    } else {
      
      cart[item] = price;
      this.textContent = 'Added';
      this.classList.add('added');
    }
    
    updateCartSummary();
  });
});


function updateCartSummary() {
  const output = document.getElementById('output');
  const items = Object.keys(cart);
  
  if (items.length === 0) {
    output.innerText = '';
    return;
  }
  
  const total = Object.values(cart).reduce((sum, price) => sum + price, 0);
  const itemsList = items.map(item => item.charAt(0).toUpperCase() + item.slice(1)).join(', ');
  
  output.innerHTML = `
    <div style="color: #FFC72C; font-weight: 600;">Items Added: ${itemsList}</div>
    <div style="margin-top: 8px; font-size: 20px;">Total: ₹${total}</div>
  `;
}


document.getElementById('placeOrderBtn').addEventListener('click', function() {
  const items = Object.keys(cart);
  
  if (items.length === 0) {
    alert('Please add items to your order first!');
    return;
  }
  
  const total = Object.values(cart).reduce((sum, price) => sum + price, 0);
  const itemsList = items.map(item => item.charAt(0).toUpperCase() + item.slice(1)).join(', ');
  
  alert(`Order Placed Successfully!\n\nItems: ${itemsList}\nTotal: ₹${total}\n\nThank you for ordering from McDonald's!`);
  

  cart = {};
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.textContent = 'Add';
    btn.classList.remove('added');
  });
  document.getElementById('output').innerText = '';
});


