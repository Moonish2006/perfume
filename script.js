const products = [
  { id:1,  name:"Rose Essence",    brand:"LUXE FLORAL",    price:999,  img:"images/p1.jpg",  desc:"A delicate blend of Bulgarian roses and white musk.", stars:5, isNew:true  },
  { id:2,  name:"Oud Royal",       brand:"LUXE ORIENTAL",  price:1499, img:"images/p2.jpg",  desc:"Rich Arabian oud with hints of amber and sandalwood.", stars:5, isNew:false },
  { id:3,  name:"Vanilla Mist",    brand:"LUXE GOURMAND",  price:899,  img:"images/p3.jpg",  desc:"Warm vanilla and caramel with a soft powdery finish.", stars:4, isNew:true  },
];

const bestSellers = [
  { id:4,  name:"Black Orchid",    brand:"LUXE NOIR",      price:1799, img:"images/p4.jpg",  desc:"Dark orchid, patchouli and dark chocolate.",           stars:5, isNew:true  },
  { id:5,  name:"Jasmine Nights",  brand:"LUXE FLORAL",    price:1099, img:"images/p5.jpg",  desc:"Jasmine and tuberose with a warm sandalwood base.",    stars:4, isNew:false },
  { id:6,  name:"Cedar Wood",      brand:"LUXE WOODY",     price:1299, img:"images/p6.jpg",  desc:"Cedarwood and vetiver with a touch of bergamot.",      stars:5, isNew:false },
];

const womenCollection = [
  { id:7,  name:"Velvet Peony",    brand:"LUXE FEMME",     price:1199, img:"images/p7.jpg",  desc:"Peony petals wrapped in velvet musk and warm amber.",  stars:5, isNew:true  },
  { id:8,  name:"Cherry Blossom",  brand:"LUXE FEMME",     price:999,  img:"images/p8.jpg",  desc:"Cherry blossoms with a hint of fresh green tea.",      stars:4, isNew:false },
  { id:9,  name:"Iris Royale",     brand:"LUXE FEMME",     price:1399, img:"images/p9.jpg",  desc:"Powdery iris and violet with a creamy sandalwood base.",stars:5, isNew:false },
];

const menCollection = [
  { id:10, name:"Noir Intense",    brand:"LUXE HOMME",     price:1499, img:"images/p10.jpg", desc:"Black pepper and leather with a smoky vetiver base.",  stars:5, isNew:true  },
  { id:11, name:"Aqua Titan",      brand:"LUXE HOMME",     price:1199, img:"images/p11.jpg", desc:"Aquatic freshness with mint and white cedar.",         stars:4, isNew:false },
  { id:12, name:"Tobacco & Oud",   brand:"LUXE HOMME",     price:1899, img:"images/p12.jpg", desc:"Tobacco leaf and aged oud with a hint of dark rum.",   stars:5, isNew:false },
];

const limitedEdition = [
  { id:13, name:"Gold Elixir",     brand:"LUXE RARE",      price:2999, img:"images/p13.jpg", desc:"Gold-infused fragrance with rare oud and amber.",      stars:5, isNew:true  },
  { id:14, name:"Amber Absolute",  brand:"LUXE RARE",      price:2499, img:"images/p14.jpg", desc:"Pure amber resin with labdanum and benzoin.",          stars:5, isNew:false },
  { id:15, name:"Mystic Oud",      brand:"LUXE RARE",      price:3499, img:"images/p15.jpg", desc:"Cambodian oud with rose absolute and saffron.",        stars:5, isNew:true  },
];

const allProducts = [...products, ...bestSellers, ...womenCollection, ...menCollection, ...limitedEdition];

let cart = [];
let current = {};
let currentIntensity = 5;

const FALLBACK = "images/p1.jpg";

function renderCards(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';

    if (p.isNew) {
      const badge = document.createElement('div');
      badge.className = 'badge-new';
      badge.textContent = 'NEW';
      card.appendChild(badge);
    }

    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.loading = 'lazy';
    img.onerror = function () { this.src = FALLBACK; };
    card.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const brand = document.createElement('div');
    brand.className = 'brand';
    brand.textContent = p.brand;

    const name = document.createElement('h3');
    name.textContent = p.name;

    const stars = document.createElement('div');
    stars.className = 'stars';
    stars.textContent = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = '₹' + p.price;

    const btn = document.createElement('button');
    btn.textContent = 'VIEW & ADD TO CART';
    btn.addEventListener('click', () => openPopup(p.id));

    body.appendChild(brand);
    body.appendChild(name);
    body.appendChild(stars);
    body.appendChild(price);
    body.appendChild(btn);
    card.appendChild(body);
    container.appendChild(card);
  });
}

function openPopup(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  current = p;
  document.getElementById('popImg').src                           = p.img;
  document.getElementById('popName').textContent                  = p.name;
  document.getElementById('popBrand').textContent                 = p.brand;
  document.getElementById('popPrice').textContent                 = p.price;
  document.getElementById('popDesc').textContent                  = p.desc;
  document.getElementById('ival').textContent                     = 5;
  document.querySelector('#popupOverlay input[type=range]').value = 5;
  currentIntensity = 5;
  document.getElementById('popupOverlay').classList.add('active');
}

function closePopup() {
  document.getElementById('popupOverlay').classList.remove('active');
}

function updateIntensity(val) {
  document.getElementById('ival').textContent = val;
  currentIntensity = val;
}

function addToCart() {
  cart.push({ ...current, size: document.getElementById('size').value, intensity: currentIntensity });
  document.getElementById('count').textContent = cart.length;
  closePopup();
  showToast();
  renderCartItems();
}

function removeItem(i) {
  cart.splice(i, 1);
  document.getElementById('count').textContent = cart.length;
  renderCartItems();
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  el.innerHTML = '';
  if (!cart.length) {
    el.innerHTML = '<div class="empty-cart"><i class="fas fa-bag-shopping"></i><br>Your bag is empty</div>';
    document.getElementById('cartFooter').style.display = 'none';
    return;
  }
  document.getElementById('cartFooter').style.display = 'block';
  cart.forEach((item, i) => {
    const row = document.createElement('div');
    row.className = 'cart-item';

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    img.onerror = function () { this.src = FALLBACK; };

    const info = document.createElement('div');
    info.className = 'cart-item-info';
    const h4 = document.createElement('h4');
    h4.textContent = item.name;
    const p = document.createElement('p');
    p.textContent = item.size + ' · Intensity ' + item.intensity + '/10';
    const itemPrice = document.createElement('div');
    itemPrice.className = 'item-price';
    itemPrice.textContent = '₹' + item.price;
    info.appendChild(h4);
    info.appendChild(p);
    info.appendChild(itemPrice);

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
    removeBtn.addEventListener('click', () => removeItem(i));

    row.appendChild(img);
    row.appendChild(info);
    row.appendChild(removeBtn);
    el.appendChild(row);
  });
  document.getElementById('total').textContent = cart.reduce((s, item) => s + item.price, 0);
}

function openCart() {
  document.getElementById('cartPanel').style.display = 'block';
  document.getElementById('cartOverlay').classList.add('active');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartPanel').style.display = 'none';
  document.getElementById('cartOverlay').classList.remove('active');
}

function showToast() {
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

renderCards(products,        'productGrid');
renderCards(bestSellers,     'bestGrid');
renderCards(womenCollection, 'womenGrid');
renderCards(menCollection,   'menGrid');
renderCards(limitedEdition,  'limitedGrid');
