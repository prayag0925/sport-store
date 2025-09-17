
      const cart = [];

      function updateCartCount(){
        const count = cart.reduce((s,i)=>s + i.qty, 0);
        document.getElementById('cart-count').textContent = count;
      }

      function renderCart(){
        const container = document.getElementById('cartItems');
        container.innerHTML = '';
        let total = 0;
        cart.forEach((item, idx)=>{
          total += item.price * item.qty;
          const el = document.createElement('div');
          el.className = 'list-group-item d-flex justify-content-between align-items-center';
          el.innerHTML = `
            <div>
              <div class="fw-bold">${item.name}</div>
              <small class="text-muted">${item.option ? item.option : ''} • ₹${item.price} x ${item.qty}</small>
            </div>
            <div class="d-flex align-items-center">
              <button class="btn btn-sm btn-outline-secondary me-2" onclick="changeQty(${idx}, -1)">-</button>
              <button class="btn btn-sm btn-outline-secondary me-2" onclick="changeQty(${idx}, 1)">+</button>
              <button class="btn btn-sm btn-danger" onclick="removeItem(${idx})">Remove</button>
            </div>
          `;
          container.appendChild(el);
        });
        document.getElementById('cartTotal').textContent = '₹' + total;
      }

      function changeQty(i, delta){
        cart[i].qty += delta;
        if(cart[i].qty <= 0) cart.splice(i,1);
        updateCartCount(); renderCart();
      }

      function removeItem(i){ cart.splice(i,1); updateCartCount(); renderCart(); }

      function addToCartFromCard(cardEl){
        const id = cardEl.dataset.id;
        const name = cardEl.dataset.name;
        const price = Number(cardEl.dataset.price);
        const stock = Number(cardEl.dataset.stock);
        const img = cardEl.dataset.image;
        const optionSelect = cardEl.querySelector('.size-select');
        const option = optionSelect ? optionSelect.value : null;

    
        const existing = cart.find(i=>i.id === id && i.option === option);
        if(existing){
          if(existing.qty < stock) existing.qty += 1;
          else alert('Sorry, no more stock for this option.');
        } else {
          cart.push({id, name, price, qty:1, option, stock, img});
        }
        updateCartCount(); renderCart();
      }

 
      document.querySelectorAll('.add-to-cart').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
          const card = e.target.closest('.product-card');
          addToCartFromCard(card);

          const cartCanvas = new bootstrap.Offcanvas(document.getElementById('cartCanvas'));
          cartCanvas.show();
        });
      });

      
      document.getElementById('categoryFilter').addEventListener('change', (e)=>{
        const cat = e.target.value;
        document.querySelectorAll('.product-card').forEach(card=>{
          if(cat === 'all' || card.dataset.category === cat) card.closest('.col-12').style.display = '';
          else card.closest('.col-12').style.display = 'none';
        });
      });

      document.getElementById('checkoutBtn').addEventListener('click', ()=>{
        if(cart.length === 0) { alert('Cart is empty'); return; }
        alert('Checkout demo — this is client-side only.');
      });

    