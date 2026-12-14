const products = [
  {
    id: 1,
    name: 'آيسد كراميل لاتيه',
    category: 'cold',
    price: 32,
    badge: 'الأكثر طلباً',
    desc: 'إسبريسو مزدوج مع حليب مثلج وكراميل منزلي.',
    img: 'images/iced-latte.jpg',
  },
  {
    id: 2,
    name: 'كابتشينو فيلور',
    category: 'hot',
    price: 26,
    badge: 'كلاسيكي',
    desc: 'رغوة حليب مخملية مع إسبريسو أرابيكا محمص.',
    img: 'images/croissant.jpg',
  },
  {
    id: 3,
    name: 'كرواسون بالزبدة الفرنسية',
    category: 'pastry',
    price: 18,
    badge: 'طازج يومياً',
    desc: 'عجينة مورقة مقرمشة مخبوزة كل صباح.',
    img: 'images/croissant.jpg',
  },
  {
    id: 4,
    name: 'دوبل إسبريسو مختص',
    category: 'hot',
    price: 20,
    badge: 'مختص',
    desc: 'استخلاص غني بنكهات الشوكولاتة الداكنة والبندق.',
    img: 'images/iced-latte.jpg',
  },
  {
    id: 5,
    name: 'سبانيش لاتيه بارد',
    category: 'cold',
    price: 34,
    badge: 'مميز',
    desc: 'مزيج كريمي منعش من القهوة والحليب المكثف.',
    img: 'images/iced-latte.jpg',
  },
  {
    id: 6,
    name: 'فلات وايت',
    category: 'hot',
    price: 28,
    badge: '',
    desc: 'جرعتا إسبريسو مع حليب مبخر ناعم الملمس.',
    img: 'images/croissant.jpg',
  },
  {
    id: 7,
    name: 'باقة فطور الصباح',
    category: 'pastry',
    price: 38,
    badge: 'عرض الصباح',
    desc: 'كابتشينو ساخن + كرواسون طازج بالزبدة.',
    img: 'images/croissant.jpg',
  },
  {
    id: 8,
    name: 'أفوجاتو إيطالي',
    category: 'cold',
    price: 36,
    badge: 'جديد',
    desc: 'آيس كريم فانيليا يصب فوقه إسبريسو ساخن.',
    img: 'images/iced-latte.jpg',
  },
];

let activeCat = 'all';
let searchTerm = '';
const cart = {};

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.add('hidden'), 2800);
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const filtered = products.filter(p => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const matchSearch = p.name.includes(searchTerm) || p.desc.includes(searchTerm);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-10 text-roast/60 font-semibold">لا توجد أصناف مطابقة للبحث حالياً.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="bg-white rounded-2xl overflow-hidden border border-roast/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div class="relative">
        <img src="${p.img}" alt="${p.name}" class="w-full h-44 object-cover" />
        ${p.badge ? `<span class="absolute top-3 right-3 bg-espresso/85 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-full">${p.badge}</span>` : ''}
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-extrabold text-base text-espresso">${p.name}</h3>
            <span class="font-extrabold text-sm text-caramel shrink-0">${p.price} ر.س</span>
          </div>
          <p class="text-xs text-roast/70 mt-1.5 leading-relaxed">${p.desc}</p>
        </div>
        <button type="button" data-add-id="${p.id}" class="add-cart-btn w-full py-2.5 rounded-xl bg-oat hover:bg-espresso hover:text-white text-espresso font-bold text-xs transition-colors flex items-center justify-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>أضف للطلب</span>
        </button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.addId);
      cart[id] = (cart[id] || 0) + 1;
      updateCartUI();
      showToast('تمت إضافة الصنف إلى طلبك');
    });
  });

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function updateCartUI() {
  let count = 0;
  let total = 0;
  const container = document.getElementById('cartItemsContainer');
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

  if (entries.length === 0) {
    container.innerHTML = `<div class="text-center py-16 text-roast/50 text-sm font-semibold">سلة الطلب فارغة حالياً.<br/>أضف مشروباً من المنيو للبدء.</div>`;
  } else {
    container.innerHTML = entries.map(([idStr, qty]) => {
      const item = products.find(p => p.id === Number(idStr));
      count += qty;
      total += item.price * qty;
      return `
        <div class="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-roast/10">
          <img src="${item.img}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="font-bold text-sm text-espresso truncate">${item.name}</h4>
            <p class="text-xs text-caramel font-bold">${item.price * qty} درهم</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" data-dec="${item.id}" class="w-7 h-7 rounded-lg bg-oat font-bold text-sm">-</button>
            <span class="text-xs font-extrabold w-4 text-center">${qty}</span>
            <button type="button" data-inc="${item.id}" class="w-7 h-7 rounded-lg bg-oat font-bold text-sm">+</button>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-inc]').forEach(b => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.inc);
        cart[id] += 1;
        updateCartUI();
      });
    });
    container.querySelectorAll('[data-dec]').forEach(b => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.dec);
        cart[id] = Math.max(0, cart[id] - 1);
        updateCartUI();
      });
    });
  }

  document.getElementById('cartBadge').textContent = String(count);
  document.getElementById('cartTotal').textContent = `${total} درهم`;
}

// Category & Search
document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    activeCat = tab.dataset.cat;
    document.querySelectorAll('.cat-tab').forEach(t => {
      t.classList.remove('bg-espresso', 'text-white');
      t.classList.add('bg-white', 'text-roast', 'border', 'border-roast/15');
    });
    tab.classList.remove('bg-white', 'text-roast', 'border', 'border-roast/15');
    tab.classList.add('bg-espresso', 'text-white');
    renderMenu();
  });
});

document.getElementById('menuSearch').addEventListener('input', (e) => {
  searchTerm = e.target.value.trim();
  renderMenu();
});

// Mobile Menu
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});
document.querySelectorAll('#mobileMenu a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobileMenu').classList.add('hidden'));
});

// Cart Drawer
document.getElementById('openCartBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.remove('hidden');
});
document.getElementById('closeCartBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.add('hidden');
});
document.getElementById('checkoutCartBtn').addEventListener('click', () => {
  const total = document.getElementById('cartTotal').textContent;
  if (total === '0 درهم') {
    showToast('أضف صنفاً واحداً على الأقل قبل التأكيد');
    return;
  }
  const customer = document.getElementById('pickupNameInput').value.trim() || 'زبوننا الكريم';
  document.getElementById('cartDrawer').classList.add('hidden');
  showToast(`تم تجهيز طلب ${customer} (${total}) للإرسال عبر واتساب!`);
  if (typeof confetti === 'function') confetti({ particleCount: 55, spread: 55, origin: { y: 0.7 } });
});

// Reservation Modal
const openRes = () => document.getElementById('reserveModal').classList.remove('hidden');
document.getElementById('openReserveModalBtn').addEventListener('click', openRes);
document.getElementById('mobileReserveBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.add('hidden');
  openRes();
});
document.getElementById('visitReserveBtn').addEventListener('click', openRes);
document.getElementById('closeReserveBtn').addEventListener('click', () => {
  document.getElementById('reserveModal').classList.add('hidden');
});
document.getElementById('reserveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const time = document.getElementById('resTime').value.trim();
  document.getElementById('reserveModal').classList.add('hidden');
  showToast(`تم تأكيد حجز الطاولة باسم ${name} (${time})`);
  if (typeof confetti === 'function') confetti({ particleCount: 60, spread: 60, origin: { y: 0.65 } });
});

// QR Modal & Map/IG buttons
document.getElementById('openQrModalBtn').addEventListener('click', () => {
  document.getElementById('qrModal').classList.remove('hidden');
});
document.getElementById('closeQrBtn').addEventListener('click', () => {
  document.getElementById('qrModal').classList.add('hidden');
});
document.getElementById('openMapToastBtn').addEventListener('click', () => {
  showToast('فتح موقع المقهى: شارع فرنسا، أكدال — الرباط');
});
document.getElementById('igBtn').addEventListener('click', () => {
  showToast('حساب إنستغرام: @velourcafe.rabat');
});

// Scroll Reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Init
renderMenu();
updateCartUI();
if (typeof lucide !== 'undefined') lucide.createIcons();
