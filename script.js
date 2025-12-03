
/* script.js
 - Handles translations (ar/fr/en), direction, language selection
 - Basic cart using localStorage
*/

const translations = {
  en: {
    "nav.home":"Home","nav.product":"Product","nav.about":"About","nav.contact":"Contact",
    "cta.buy":"Buy Now","hero.title":"Smothy Energy & Focus","hero.subtitle":"Natural capsules for steady energy and focus.",
    "hero.desc":"100% natural capsules — no added sugar, no artificial stuff. Feel alert and focused all day.",
    "hero.cta":"Order Now","hero.learn":"Learn More","hero.card_title":"30 capsules","hero.card_sub":"One month supply",
    "features.title":"Why choose Smothy?","features.energy":"Sustained Energy","features.energy_desc":"Natural boost without crashes.",
    "features.focus":"Improved Focus","features.focus_desc":"Better concentration during study/work.",
    "features.natural":"100% Natural","features.natural_desc":"No artificial ingredients.",
    "products.title":"Our Offers","products.starter.title":"Starter","products.starter.desc":"30 capsules","products.medium.title":"Medium","products.medium.desc":"90 capsules",
    "products.family.title":"Family","products.family.desc":"180 capsules","products.buy":"Buy",
    "product.title":"Smothy Energy & Focus","product.short":"Natural capsules for energy and focus.","product.qty":"Quantity",
    "product.add":"Add to Cart","product.buy_now":"Buy Now","product.details":"Product details","product.detail1":"100% natural ingredients","product.detail2":"No added sugar","product.detail3":"Ginseng, B-vitamins, green tea",
    "cart.title":"Your Cart","cart.subtotal":"Subtotal","cart.checkout":"Proceed to Checkout",
    "checkout.title":"Checkout","checkout.name":"Full name","checkout.phone":"Phone","checkout.address":"Address","checkout.pay":"Place Order","checkout.back":"Back to Cart","checkout.success":"Thank you! Your order has been placed.",
    "footer.desc":"100% natural capsules for daily energy.","footer.links":"Quick Links","footer.contact":"Contact"
  },
  fr: {
    "nav.home":"Accueil","nav.product":"Produit","nav.about":"À propos","nav.contact":"Contact",
    "cta.buy":"Acheter","hero.title":"Smothy Energy & Focus","hero.subtitle":"Gélules naturelles pour énergie et concentration.",
    "hero.desc":"100% naturelles — sans sucres ajoutés, sans produits artificiels. Restez concentré toute la journée.",
    "hero.cta":"Commander","hero.learn":"En savoir plus","hero.card_title":"30 capsules","hero.card_sub":"Pour 1 mois",
    "features.title":"Pourquoi choisir Smothy ?","features.energy":"Énergie durable","features.energy_desc":"Énergie naturelle sans coup de fatigue.","features.focus":"Meilleure concentration","features.focus_desc":"Plus de concentration pour le travail/études.",
    "features.natural":"100% Naturel","features.natural_desc":"Sans ingrédients artificiels.",
    "products.title":"Nos offres","products.starter.title":"Starter","products.starter.desc":"30 capsules","products.medium.title":"Moyen","products.medium.desc":"90 capsules",
    "products.family.title":"Famille","products.family.desc":"180 capsules","products.buy":"Acheter",
    "product.title":"Smothy Energy & Focus","product.short":"Gélules naturelles pour énergie et concentration.","product.qty":"Quantité",
    "product.add":"Ajouter au panier","product.buy_now":"Acheter maintenant","product.details":"Détails du produit","product.detail1":"Ingrédients 100% naturels","product.detail2":"Sans sucre ajouté","product.detail3":"Ginseng, vitamines B, thé vert",
    "cart.title":"Votre Panier","cart.subtotal":"Sous-total","cart.checkout":"Passer à la caisse",
    "checkout.title":"Paiement","checkout.name":"Nom complet","checkout.phone":"Téléphone","checkout.address":"Adresse","checkout.pay":"Passer la commande","checkout.back":"Retour au panier","checkout.success":"Merci ! Votre commande a été passée.",
    "footer.desc":"Gélules 100% naturelles pour énergie quotidienne.","footer.links":"Liens rapides","footer.contact":"Contact"
  },
  ar: {
    "nav.home":"الرئيسية","nav.product":"المنتج","nav.about":"من نحن","nav.contact":"اتصل بنا",
    "cta.buy":"اطلب الآن","hero.title":"Smothy للطاقة والتركيز","hero.subtitle":"كبسولات طبيعية لطاقة وتركيز مستمر.",
    "hero.desc":"100% طبيعية — بلا سكريات مضافة، بلا مواد صناعية. احس بالنشاط والتركيز طوال اليوم.",
    "hero.cta":"اطلب الآن","hero.learn":"المزيد","hero.card_title":"30 كبسولة","hero.card_sub":"تكفي لشهر",
    "features.title":"علاش تختار Smothy؟","features.energy":"طاقة مستمرة","features.energy_desc":"دفعة طبيعية بلا انهيار.",
    "features.focus":"تركيز أفضل","features.focus_desc":"تركيز أحسن فالعمل والدراسة.",
    "features.natural":"100% طبيعي","features.natural_desc":"بلا مكونات صناعية.",
    "products.title":"عروضنا","products.starter.title":"باقة المبتدئ","products.starter.desc":"30 كبسولة","products.medium.title":"الباقة المتوسطة","products.medium.desc":"90 كبسولة",
    "products.family.title":"الباقة العائلية","products.family.desc":"180 كبسولة","products.buy":"اشترِ",
    "product.title":"Smothy للطاقة والتركيز","product.short":"كبسولات طبيعية للطاقة والتركيز.","product.qty":"الكمية",
    "product.add":"أضف إلى السلة","product.buy_now":"اشترِ الآن","product.details":"تفاصيل المنتج","product.detail1":"مكونات 100% طبيعية","product.detail2":"بلا سكريات مضافة","product.detail3":"جينسنغ، فيتامينات ب، شاي أخضر",
    "cart.title":"سلة المشتريات","cart.subtotal":"المجموع الفرعي","cart.checkout":"المتابعة للدفع",
    "checkout.title":"إتمام الشراء","checkout.name":"الاسم الكامل","checkout.phone":"الهاتف","checkout.address":"العنوان","checkout.pay":"إتمام الطلب","checkout.back":"العودة للسلة","checkout.success":"شكراً! تم تسجيل طلبك.",
    "footer.desc":"كبسولات 100% طبيعية للطاقة اليومية.","footer.links":"روابط سريعة","footer.contact":"اتصل"
  }
};

function i18nApply(lang){
  const elems = document.querySelectorAll('[data-i18n]');
  elems.forEach(el=>{
    const key = el.getAttribute('data-i18n');
    const text = (translations[lang] && translations[lang][key]) || translations.en[key] || key;
    el.textContent = text;
  });

  // set dir and font for Arabic
  if(lang === 'ar'){
    document.documentElement.dir = 'rtl';
    document.body.style.fontFamily = "'Cairo', sans-serif";
  } else {
    document.documentElement.dir = 'ltr';
    document.body.style.fontFamily = "'Inter', sans-serif";
  }
}

// language detection and selection
function detectLang(){
  const saved = localStorage.getItem('site_lang');
  if(saved && saved !== 'auto') return saved;
  const nav = navigator.language || navigator.userLanguage || 'en';
  if(nav.startsWith('ar')) return 'ar';
  if(nav.startsWith('fr')) return 'fr';
  return 'en';
}

function setLang(lang){
  if(lang === 'auto'){
    lang = detectLang();
    localStorage.setItem('site_lang','auto');
  } else {
    localStorage.setItem('site_lang', lang);
  }
  i18nApply(lang);
  const selects = document.querySelectorAll('#langSelect');
  selects.forEach(s => { if(s) s.value = localStorage.getItem('site_lang') || 'auto' });
}

document.addEventListener('DOMContentLoaded', ()=>{
  // init year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // language init
  const initial = localStorage.getItem('site_lang') || 'auto';
  document.querySelectorAll('#langSelect').forEach(s=>{
    s.value = initial;
    s.addEventListener('change', (e)=> setLang(e.target.value));
  });
  setLang(initial === 'auto' ? detectLang() : initial);

  // CART: simple add/read from localStorage
  const cartKey = 'smothy_cart_v1';
  function readCart(){ return JSON.parse(localStorage.getItem(cartKey) || '[]');}
  function saveCart(c){ localStorage.setItem(cartKey, JSON.stringify(c)); updateCartUI();}

  function updateCartUI(){
    const cart = readCart();
    const count = cart.reduce((sum,i)=> sum + (i.qty||0),0);
    document.querySelectorAll('#cartCount').forEach(el=>el.textContent = count);
    const subtotal = cart.reduce((s,i)=> s + (i.price * i.qty),0);
    const subtotalEl = document.getElementById('subtotal');
    if(subtotalEl) subtotalEl.textContent = subtotal + ' MAD';
    // render cart page rows
    const container = document.getElementById('cartContainer');
    if(container){
      container.innerHTML = '';
      if(cart.length === 0){
        container.innerHTML = '<div class="notice">Cart is empty</div>';
      } else {
        cart.forEach(item=>{
          const row = document.createElement('div');
          row.className = 'cart-row';
          row.innerHTML = `
            <div>
              <strong>${item.title}</strong><br><small>${item.qty} x ${item.price} MAD</small>
            </div>
            <div>
              <button class="btn small" data-id="${item.id}" data-action="dec">-</button>
              <button class="btn small" data-id="${item.id}" data-action="inc">+</button>
              <button class="btn small" data-id="${item.id}" data-action="remove">Remove</button>
            </div>
          `;
          container.appendChild(row);
        });
      }
    }
  }

  // Add to cart from product page
  const addBtn = document.getElementById('addToCartBtn');
  if(addBtn){
    addBtn.addEventListener('click',()=>{
      const product = JSON.parse(addBtn.getAttribute('data-product'));
      const qtyEl = document.getElementById('qty');
      const qty = Math.max(1, parseInt(qtyEl.value || '1'));
      const cart = readCart();
      const idx = cart.findIndex(i=>i.id === product.id);
      if(idx >= 0) cart[idx].qty += qty;
      else cart.push({id:product.id,title:product.title,price:product.price,qty});
      saveCart(cart);
      alert('Added to cart');
    });
  }

  // cart buttons (inc/dec/remove)
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    if(!action || !id) return;
    const cart = readCart();
    const idx = cart.findIndex(i=> i.id === id);
    if(idx < 0) return;
    if(action === 'inc') cart[idx].qty += 1;
    if(action === 'dec') cart[idx].qty = Math.max(1, cart[idx].qty - 1);
    if(action === 'remove') cart.splice(idx,1);
    saveCart(cart);
  });

  // checkout form
  const checkoutForm = document.getElementById('checkoutForm');
  if(checkoutForm){
    checkoutForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      // basic validation
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const address = document.getElementById('custAddress').value.trim();
      if(!name || !phone || !address){ alert('Please fill required fields'); return; }
      // here you'd send order to backend — for now simulate success
      localStorage.removeItem('smothy_cart_v1');
      updateCartUI();
      document.getElementById('orderSuccess').style.display = 'block';
      checkoutForm.reset();
    });
  }

  updateCartUI();
});
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let status = document.getElementById("statusMsg");

    if (name === "" || email === "" || message === "") {
        status.innerHTML = "❗ المرجو ملء جميع الحقول";
        status.style.color = "red";
        return;
    }

    status.innerHTML = "✔ تم إرسال الرسالة بنجاح (محاكات فقط)";
    status.style.color = "green";

    // باش يتسافطو مع Backend حقيقي :
    // fetch("send.php", { method: "POST", body: new FormData(this) })
});
console.log("About page loaded successfully.");

