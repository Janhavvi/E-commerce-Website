document.addEventListener('DOMContentLoaded',()=>{
  const menuToggle=document.getElementById('menuToggle');
  const mainNav=document.getElementById('mainNav');
  const toast=document.getElementById('toast');
  const cartCount=document.querySelector('.cart-count');
  let count=0;

  menuToggle.addEventListener('click',()=>{
    mainNav.classList.toggle('open');
  });

  // add subtle header shadow on scroll for depth
  const header = document.querySelector('.site-header');
  const onScroll = ()=>{
    if(window.scrollY>8) header.classList.add('shadow'); else header.classList.remove('shadow');
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  document.addEventListener('click',e=>{
    if(e.target.matches('.add-cart')){
      const card=e.target.closest('.product-card');
      const name=card?.dataset?.name||'Item';
      count++;
      cartCount.textContent=count;
      showToast(`${name} added to cart`);
    }
  });

  function showToast(msg){
    toast.textContent=msg;toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2200);
  }
});
