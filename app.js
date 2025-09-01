(() => {
  'use strict';
  const API = 'https://fakestoreapi.com/products';
  const FALLBACK = [
    {id:1,title:'Athleisure Hoodie',category:'Apparel',price:1499,img:'https://picsum.photos/id/100/640/480'},
    {id:2,title:'Everyday Sneakers',category:'Footwear',price:2899,img:'https://picsum.photos/id/101/640/480'},
    {id:3,title:'Minimalist Backpack',category:'Accessories',price:1199,img:'https://picsum.photos/id/102/640/480'}
  ];

  const state = { products: [], cart: [] };
  const grid = document.getElementById('grid');
  const cartBtn = document.getElementById('cartBtn');
  const cartDialog = document.getElementById('cartDialog');
  const cartList = document.getElementById('cartList');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');

  const fmt = n => `₹${n}`;

  async function loadProducts(){
    try {
      const res = await fetch(API);
      const data = await res.json();
      state.products = data.map(p=>({id:p.id,title:p.title,category:p.category,price:Math.round(p.price*80),img:p.image}));
    } catch {
      state.products = FALLBACK;
    }
    render();
  }

  function render(){
    grid.innerHTML = '';
    const tpl = document.getElementById('productTpl');
    state.products.forEach(p=>{
      const node = tpl.content.firstElementChild.cloneNode(true);
      node.querySelector('img').src = p.img;
      node.querySelector('.title').textContent = p.title;
      node.querySelector('.meta').textContent = p.category;
      node.querySelector('.price').textContent = fmt(p.price);
      node.querySelector('[data-action="add"]').onclick = ()=> addToCart(p.id);
      grid.appendChild(node);
    });
  }

  function addToCart(id){
    const item = state.cart.find(i=>i.id===id);
    if(item) item.qty++;
    else state.cart.push({id, qty:1});
    updateCartUI();
    cartDialog.showModal();
  }

  function updateCartUI(){
    cartCount.textContent = state.cart.reduce((s,i)=>s+i.qty,0);
    cartList.innerHTML='';
    let total=0;
    state.cart.forEach(i=>{
      const p = state.products.find(x=>x.id===i.id);
      total += p.price*i.qty;
      const row=document.createElement('div');
      row.textContent=`${p.title} x${i.qty} - ${fmt(p.price*i.qty)}`;
      cartList.appendChild(row);
    });
    cartTotal.textContent = fmt(total);
  }

  cartBtn.onclick = ()=> cartDialog.showModal();
  document.getElementById('closeCart').onclick = ()=> cartDialog.close();
  document.getElementById('clearCartBtn').onclick = ()=>{ state.cart=[]; updateCartUI(); };

  loadProducts();
})();
