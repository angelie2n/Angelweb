document.addEventListener('DOMContentLoaded', () => {
  const yearElements = document.querySelectorAll('#year');
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });

  const storageKeys = {
    products: 'matrikon-products',
    customers: 'matrikon-customers',
    suppliers: 'matrikon-suppliers',
    transactions: 'matrikon-transactions',
    attendance: 'matrikon-attendance',
    cart: 'matrikon-cart',
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildProductIllustration(product) {
    const palette = {
      Semen: ['#d97706', '#92400e', '#f59e0b'],
      Cat: ['#2563eb', '#1d4ed8', '#60a5fa'],
      Keramik: ['#0f766e', '#134e4a', '#2dd4bf'],
      Alat: ['#7c3aed', '#5b21b6', '#a78bfa'],
    };
    const category = product.category || 'Produk';
    const [accent, accentDark, accentLight] = palette[category] || ['#d97706', '#92400e', '#f59e0b'];
    const iconMap = { Semen: '🧱', Cat: '🎨', Keramik: '🧩', Alat: '🛠️' };
    const icon = iconMap[category] || '📦';
    const label = escapeHtml(product.name || 'Produk');
    const artwork = {
      Semen: `
        <rect x="132" y="88" width="178" height="176" rx="24" fill="${accent}" opacity="0.16" />
        <rect x="156" y="68" width="130" height="72" rx="18" fill="${accentDark}" />
        <rect x="168" y="125" width="106" height="108" rx="14" fill="#ffffff" />
        <rect x="180" y="138" width="82" height="20" rx="8" fill="${accentLight}" />
        <rect x="180" y="166" width="82" height="20" rx="8" fill="${accent}" />
        <rect x="180" y="194" width="62" height="12" rx="6" fill="${accentDark}" />
      `,
      Cat: `
        <rect x="132" y="92" width="178" height="176" rx="24" fill="${accent}" opacity="0.16" />
        <rect x="154" y="116" width="132" height="118" rx="18" fill="#ffffff" />
        <rect x="176" y="136" width="88" height="78" rx="14" fill="${accentLight}" />
        <path d="M176 136h88" stroke="${accentDark}" stroke-width="10" stroke-linecap="round" />
        <circle cx="214" cy="174" r="24" fill="${accentDark}" opacity="0.9" />
      `,
      Keramik: `
        <rect x="132" y="92" width="178" height="176" rx="24" fill="${accent}" opacity="0.16" />
        <rect x="154" y="112" width="132" height="128" rx="20" fill="#ffffff" />
        <rect x="176" y="134" width="44" height="44" rx="10" fill="${accentLight}" />
        <rect x="230" y="134" width="44" height="44" rx="10" fill="${accent}" />
        <rect x="176" y="188" width="44" height="44" rx="10" fill="${accent}" />
        <rect x="230" y="188" width="44" height="44" rx="10" fill="${accentLight}" />
      `,
      Alat: `
        <rect x="132" y="92" width="178" height="176" rx="24" fill="${accent}" opacity="0.16" />
        <rect x="160" y="112" width="120" height="104" rx="16" fill="#ffffff" />
        <rect x="178" y="128" width="84" height="18" rx="9" fill="${accentDark}" />
        <rect x="178" y="154" width="84" height="18" rx="9" fill="${accent}" />
        <path d="M226 188l34 34" stroke="${accentDark}" stroke-width="14" stroke-linecap="round" />
        <path d="M250 212l18 18" stroke="${accentLight}" stroke-width="10" stroke-linecap="round" />
      `,
    }[category] || `
      <rect x="132" y="92" width="178" height="176" rx="24" fill="${accent}" opacity="0.16" />
      <rect x="160" y="120" width="120" height="120" rx="22" fill="#ffffff" />
      <path d="M188 153h64" stroke="${accentDark}" stroke-width="14" stroke-linecap="round" />
      <path d="M188 182h44" stroke="${accent}" stroke-width="14" stroke-linecap="round" />
    `;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <rect width="600" height="360" rx="24" fill="#fff7ed" />
      <rect x="24" y="24" width="552" height="312" rx="20" fill="${accent}" opacity="0.12" />
      <circle cx="470" cy="108" r="86" fill="${accent}" opacity="0.16" />
      ${artwork}
      <text x="300" y="176" text-anchor="middle" font-size="86">${icon}</text>
      <text x="300" y="284" text-anchor="middle" font-size="26" font-family="Arial, sans-serif" fill="#111827">${label}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getProductImage(product) {
    return product.image?.trim() || buildProductIllustration(product);
  }

  function getProductDetail(product) {
    return product.detail?.trim() || product.description?.trim() || 'Produk berkualitas yang siap membantu kebutuhan proyek Anda.';
  }

  const defaultProducts = [
    { id: 1, name: 'Semen Portland', category: 'Semen', price: 65000, stock: 120, description: 'Semen berkualitas untuk konstruksi rumah dan bangunan.', detail: 'Semen dengan daya rekat kuat untuk dinding, lantai, dan struktur bangunan.' },
    { id: 2, name: 'Cat Tembok Premium', category: 'Cat', price: 95000, stock: 80, description: 'Cat tembok tahan lama dan warna tajam.', detail: 'Cat tembok premium yang tahan lama, cepat kering, dan hasil warna rapi.' },
    { id: 3, name: 'Keramik Lantai 60x60', category: 'Keramik', price: 125000, stock: 50, description: 'Keramik anti slip cocok untuk rumah modern.', detail: 'Keramik lantai anti slip dengan motif modern dan permukaan halus.' },
    { id: 4, name: 'Set Alat Pertukangan', category: 'Alat', price: 180000, stock: 30, description: 'Palu, obeng, meteran, dan alat kerja lainnya.', detail: 'Komplit alat pertukangan untuk pekerjaan rumah, renovasi, dan proyek kecil.' },
  ];

  const defaultCustomers = [
    { id: 1, name: 'Budi Santoso', phone: '081234567890' },
    { id: 2, name: 'Rina Wijaya', phone: '082345678901' },
  ];

  const defaultSuppliers = [
    { id: 1, name: 'CV Bangun Jaya', contact: '085678912345' },
    { id: 2, name: 'PT Material Sejahtera', contact: '081298765432' },
  ];

  const defaultAttendance = [
    { id: 1, name: 'Andi', status: 'Hadir' },
    { id: 2, name: 'Sari', status: 'Hadir' },
    { id: 3, name: 'Doni', status: 'Sakit' },
  ];

  function getStoredData(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (error) {
      console.warn(`Gagal membaca ${key}:`, error);
      return fallback;
    }
  }

  function saveData(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Gagal menyimpan ${key}:`, error);
    }
  }

  function formatRupiah(value) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
  }

  let products = Array.isArray(getStoredData(storageKeys.products, defaultProducts)) ? getStoredData(storageKeys.products, defaultProducts) : defaultProducts;
  let cart = Array.isArray(getStoredData(storageKeys.cart, [])) ? getStoredData(storageKeys.cart, []) : [];
  let transactions = Array.isArray(getStoredData(storageKeys.transactions, [])) ? getStoredData(storageKeys.transactions, []) : [];

  function saveState() {
    saveData(storageKeys.products, products);
    saveData(storageKeys.cart, cart);
    saveData(storageKeys.transactions, transactions);
  }

  function renderProducts() {
    const catalog = document.getElementById('productCatalog');
    const productTableBody = document.getElementById('productTableBody');
    const posProducts = document.getElementById('posProducts');
    saveData(storageKeys.products, products);

    if (catalog) {
      const activeFilter = document.querySelector('.filter-chip.active')?.dataset.category || 'Semua';
      const filtered = activeFilter === 'Semua' ? products : products.filter((p) => p.category === activeFilter);
      catalog.innerHTML = filtered.map((product) => `
        <article class="card product-card">
          <img class="product-image" src="${getProductImage(product)}" alt="${escapeHtml(product.name)}" />
          <div class="product-meta">
            <span>${product.category}</span>
            <span>Stok ${product.stock}</span>
          </div>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="product-detail">${escapeHtml(getProductDetail(product))}</p>
          <div class="product-price">${formatRupiah(product.price)}</div>
          <div class="product-actions">
            <button class="btn" data-add-product="${product.id}" ${product.stock <= 0 ? 'disabled' : ''}>${product.stock <= 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}</button>
          </div>
        </article>
      `).join('');
    }

    if (productTableBody) {
      productTableBody.innerHTML = products.map((product) => `
        <tr>
          <td>${escapeHtml(product.name)}</td>
          <td>${escapeHtml(product.category)}</td>
          <td>${formatRupiah(product.price)}</td>
          <td>${product.stock}</td>
          <td>
            <button class="btn btn-secondary" data-edit-product="${product.id}">Ubah</button>
            <button class="btn btn-secondary" data-delete-product="${product.id}">Hapus</button>
          </td>
        </tr>
      `).join('');
    }

    if (posProducts) {
      posProducts.innerHTML = products.map((product) => `
        <article class="pos-item">
          <div>
            <strong>${escapeHtml(product.name)}</strong>
            <div>${escapeHtml(product.category)}</div>
          </div>
          <div>
            <div>${formatRupiah(product.price)}</div>
            <button class="btn" data-add-product="${product.id}" ${product.stock <= 0 ? 'disabled' : ''}>+ Keranjang</button>
          </div>
        </article>
      `).join('');
    }

    renderCartPanel();
    renderDashboard();
    renderReports();
  }

  function renderCartPanel() {
    const productCartItems = document.getElementById('productCartItems');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const totalAmount = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

    if (productCartItems) {
      if (!cart.length) {
        productCartItems.innerHTML = '<p class="hint">Keranjang masih kosong.</p>';
      } else {
        productCartItems.innerHTML = cart.map((item) => `
          <article class="cart-item">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div>${item.qty} x ${formatRupiah(item.price)}</div>
            </div>
            <div class="cart-actions">
              <button class="btn btn-secondary" data-decrease-item="${item.id}">−</button>
              <span>${item.qty}</span>
              <button class="btn btn-secondary" data-increase-item="${item.id}">+</button>
              <button class="btn btn-secondary" data-remove-item="${item.id}">Hapus</button>
            </div>
          </article>
        `).join('');
      }
    }

    if (cartItems) {
      cartItems.innerHTML = cart.length
        ? cart.map((item) => `
          <article class="cart-item">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div>${item.qty} x ${formatRupiah(item.price)}</div>
            </div>
            <div class="cart-actions">
              <button class="btn btn-secondary" data-decrease-item="${item.id}">−</button>
              <span>${item.qty}</span>
              <button class="btn btn-secondary" data-increase-item="${item.id}">+</button>
              <button class="btn btn-secondary" data-remove-item="${item.id}">Hapus</button>
            </div>
          </article>
        `).join('')
        : '<p>Keranjang masih kosong.</p>';
    }

    if (cartTotal) {
      cartTotal.textContent = formatRupiah(totalAmount);
    }
  }

  function clearCart() {
    cart = [];
    saveState();
    renderProducts();
  }

  function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    if (product.stock <= 0) {
      alert('Stok produk ini sudah habis.');
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      if (product.stock <= existingItem.qty) {
        alert('Stok tidak mencukupi untuk menambah qty ini.');
        return;
      }
      existingItem.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    saveState();
    renderProducts();
  }

  function changeCartQuantity(productId, delta) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return;

    if (delta < 0 && item.qty === 1) {
      cart = cart.filter((entry) => entry.id !== productId);
    } else {
      const product = products.find((entry) => entry.id === productId);
      if (!product) return;
      const nextQty = item.qty + delta;
      if (nextQty < 1) {
        cart = cart.filter((entry) => entry.id !== productId);
      } else if (nextQty > product.stock) {
        alert('Stok tidak mencukupi untuk qty ini.');
        return;
      } else {
        item.qty = nextQty;
      }
    }

    saveState();
    renderProducts();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveState();
    renderProducts();
  }

  function handleCheckout() {
    if (!cart.length) {
      alert('Keranjang masih kosong.');
      return;
    }

    const customerName = document.getElementById('orderCustomerName')?.value.trim() || document.getElementById('customerName')?.value.trim() || 'Pelanggan';
    const orderNotes = document.getElementById('orderNotes')?.value.trim() || '-';
    const insufficient = cart.find((item) => item.qty > products.find((product) => product.id === item.id)?.stock);
    if (insufficient) {
      alert(`Stok ${insufficient.name} tidak mencukupi untuk pesanan ini.`);
      return;
    }

    cart.forEach((item) => {
      const product = products.find((entry) => entry.id === item.id);
      if (product) {
        product.stock -= item.qty;
      }
    });

    const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    transactions.unshift({
      time: new Date().toLocaleString('id-ID'),
      items: cart.map((item) => `${item.name} x${item.qty}`),
      total,
      customer: customerName,
      notes: orderNotes,
    });

    cart = [];
    saveState();
    if (document.getElementById('orderCustomerName')) {
      document.getElementById('orderCustomerName').value = '';
    }
    if (document.getElementById('orderNotes')) {
      document.getElementById('orderNotes').value = '';
    }
    renderProducts();
    renderReports();
    renderDashboard();
    alert('Pesanan berhasil dibuat.');
  }

  function initProducts() {
    const catalog = document.getElementById('productCatalog');
    const productTableBody = document.getElementById('productTableBody');
    const checkoutFromProductBtn = document.getElementById('checkoutFromProductBtn');
    const productForm = document.getElementById('productForm');
    const contactForm = document.getElementById('contactForm');
    const contactFeedback = document.getElementById('contactFeedback');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productCategoryInput = document.getElementById('productCategory');
    const productPriceInput = document.getElementById('productPrice');
    const productStockInput = document.getElementById('productStock');
    const productDescriptionInput = document.getElementById('productDescription');
    const productImageInput = document.getElementById('productImage');
    const productDetailInput = document.getElementById('productDetail');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    if (catalog) {
      document.querySelectorAll('.filter-chip').forEach((button) => {
        button.addEventListener('click', () => {
          document.querySelectorAll('.filter-chip').forEach((chip) => chip.classList.remove('active'));
          button.classList.add('active');
          renderProducts();
        });
      });
    }

    if (productForm) {
      productForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = productNameInput?.value?.trim() || '';
        const category = productCategoryInput?.value?.trim() || '';
        const price = Number(productPriceInput?.value || 0);
        const stock = Number(productStockInput?.value || 0);

        if (!name || !category) {
          alert('Nama produk dan kategori wajib diisi.');
          return;
        }

        if (Number.isNaN(price) || price < 0) {
          alert('Harga harus berupa angka dan tidak boleh negatif.');
          return;
        }

        if (Number.isNaN(stock) || stock < 0) {
          alert('Stok harus berupa angka dan tidak boleh negatif.');
          return;
        }

        const id = productIdInput.value ? Number(productIdInput.value) : Date.now();
        const payload = {
          id,
          name,
          category,
          price,
          stock,
          description: productDescriptionInput?.value?.trim() || '',
          image: productImageInput?.value?.trim() || '',
          detail: productDetailInput?.value?.trim() || '',
        };

        if (productIdInput.value) {
          products = products.map((item) => (item.id === id ? payload : item));
        } else {
          products = [payload, ...products];
        }

        productForm.reset();
        productIdInput.value = '';
        saveState();
        renderProducts();
      });
    }

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener('click', () => {
        productForm?.reset();
        productIdInput.value = '';
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', clearCart);
    }

    if (checkoutFromProductBtn) {
      checkoutFromProductBtn.addEventListener('click', handleCheckout);
    }

    if (contactForm && contactFeedback) {
      contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Terkirim';
        }
        contactFeedback.textContent = 'Pesan Anda telah diterima. Kami akan menghubungi Anda segera.';
        contactFeedback.classList.remove('error');
        contactForm.reset();
        window.setTimeout(() => {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = 'Kirim';
          }
          contactFeedback.textContent = '';
        }, 2500);
      });
    }

    document.addEventListener('click', (event) => {
      const addButton = event.target.closest('[data-add-product]');
      const editButton = event.target.closest('[data-edit-product]');
      const deleteButton = event.target.closest('[data-delete-product]');
      const increaseButton = event.target.closest('[data-increase-item]');
      const decreaseButton = event.target.closest('[data-decrease-item]');
      const removeButton = event.target.closest('[data-remove-item]');

      if (addButton) {
        addToCart(Number(addButton.dataset.addProduct));
      }

      if (editButton) {
        const productId = Number(editButton.dataset.editProduct);
        const product = products.find((item) => item.id === productId);
        if (product) {
          const productIdInput = document.getElementById('productId');
          const productNameInput = document.getElementById('productName');
          const productCategoryInput = document.getElementById('productCategory');
          const productPriceInput = document.getElementById('productPrice');
          const productStockInput = document.getElementById('productStock');
          const productDescriptionInput = document.getElementById('productDescription');
          const productImageInput = document.getElementById('productImage');
          const productDetailInput = document.getElementById('productDetail');

          if (productIdInput) productIdInput.value = product.id;
          if (productNameInput) productNameInput.value = product.name;
          if (productCategoryInput) productCategoryInput.value = product.category;
          if (productPriceInput) productPriceInput.value = product.price;
          if (productStockInput) productStockInput.value = product.stock;
          if (productDescriptionInput) productDescriptionInput.value = product.description;
          if (productImageInput) productImageInput.value = product.image || '';
          if (productDetailInput) productDetailInput.value = product.detail || '';
        }
      }

      if (deleteButton) {
        const productId = Number(deleteButton.dataset.deleteProduct);
        products = products.filter((item) => item.id !== productId);
        cart = cart.filter((item) => item.id !== productId);
        saveState();
        renderProducts();
      }

      if (increaseButton) {
        changeCartQuantity(Number(increaseButton.dataset.increaseItem), 1);
      }

      if (decreaseButton) {
        changeCartQuantity(Number(decreaseButton.dataset.decreaseItem), -1);
      }

      if (removeButton) {
        removeFromCart(Number(removeButton.dataset.removeItem));
      }
    });

    renderProducts();
  }

  function initAdmin() {
    const loginView = document.getElementById('loginView');
    const adminView = document.getElementById('adminView');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const navPills = document.querySelectorAll('.nav-pill');
    const sections = document.querySelectorAll('.admin-section');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const quickActionButtons = document.querySelectorAll('.quick-action-btn');

    function switchSection(targetId) {
      if (!targetId) return;
      navPills.forEach((item) => item.classList.toggle('active', item.dataset.target === targetId));
      sections.forEach((section) => section.classList.toggle('active', section.id === targetId));
    }

    if (!loginView || !adminView || !loginForm) {
      return;
    }

    const demoUser = { email: 'admin@matrikon.com', password: 'admin123' };
    const isLoggedIn = sessionStorage.getItem('matrikon-admin') === 'true';

    if (isLoggedIn) {
      loginView.hidden = true;
      adminView.hidden = false;
    }

    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      if (email === demoUser.email && password === demoUser.password) {
        sessionStorage.setItem('matrikon-admin', 'true');
        loginView.hidden = true;
        adminView.hidden = false;
      } else {
        alert('Email atau password salah.');
      }
    });

    logoutBtn?.addEventListener('click', () => {
      sessionStorage.removeItem('matrikon-admin');
      loginView.hidden = false;
      adminView.hidden = true;
      loginForm.reset();
    });

    navPills.forEach((button) => {
      button.addEventListener('click', () => {
        switchSection(button.dataset.target);
      });
    });

    quickActionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        switchSection(button.dataset.target);
      });
    });

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', handleCheckout);
    }

    if (loginView && adminView) {
      loginView.hidden = false;
      adminView.hidden = true;
    }

    renderDashboard();
    renderReports();
    renderAttendance();
    renderCustomers();
    renderSuppliers();
  }

  function renderDashboard() {
    const statsCards = document.getElementById('statsCards');
    if (!statsCards) return;

    const totalStock = products.reduce((sum, item) => sum + item.stock, 0);
    const totalRevenue = transactions.reduce((sum, item) => sum + item.total, 0);

    statsCards.innerHTML = `
      <article class="stat-card">
        <h3>${products.length}</h3>
        <p>Produk aktif</p>
      </article>
      <article class="stat-card">
        <h3>${totalStock}</h3>
        <p>Unit stok</p>
      </article>
      <article class="stat-card">
        <h3>${transactions.length}</h3>
        <p>Transaksi</p>
      </article>
      <article class="stat-card">
        <h3>${formatRupiah(totalRevenue)}</h3>
        <p>Pendapatan</p>
      </article>
    `;
  }

  function renderReports() {
    const reportSummary = document.getElementById('reportSummary');
    const transactionTableBody = document.getElementById('transactionTableBody');
    if (!reportSummary || !transactionTableBody) return;

    const totalRevenue = transactions.reduce((sum, item) => sum + item.total, 0);

    reportSummary.innerHTML = `
      <article class="stat-card">
        <h3>${transactions.length}</h3>
        <p>Transaksi hari ini</p>
      </article>
      <article class="stat-card">
        <h3>${formatRupiah(totalRevenue)}</h3>
        <p>Jumlah penjualan</p>
      </article>
    `;

    transactionTableBody.innerHTML = transactions.length
      ? transactions.map((transaction, index) => `
        <tr>
          <td>#${index + 1}</td>
          <td>${escapeHtml(transaction.time)}</td>
          <td>${escapeHtml(transaction.items.join(', '))}<br><small>${escapeHtml(transaction.customer)} — ${escapeHtml(transaction.notes)}</small></td>
          <td>${formatRupiah(transaction.total)}</td>
        </tr>
      `).join('')
      : '<tr><td colspan="4">Belum ada transaksi.</td></tr>';
  }

  function renderAttendance() {
    const attendanceList = document.getElementById('attendanceList');
    if (!attendanceList) return;

    attendanceList.innerHTML = getStoredData(storageKeys.attendance, defaultAttendance).map((entry) => `
      <article class="attendance-item">
        <strong>${escapeHtml(entry.name)}</strong>
        <span>${escapeHtml(entry.status)}</span>
      </article>
    `).join('');
  }

  function renderCustomers() {
    const customerTableBody = document.getElementById('customerTableBody');
    const customerForm = document.getElementById('customerForm');
    if (!customerTableBody || !customerForm) return;

    let customers = getStoredData(storageKeys.customers, defaultCustomers);

    function render() {
      saveData(storageKeys.customers, customers);
      customerTableBody.innerHTML = customers.map((customer) => `
        <tr>
          <td>${escapeHtml(customer.name)}</td>
          <td>${escapeHtml(customer.phone)}</td>
        </tr>
      `).join('');
    }

    render();
    customerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const customerName = document.getElementById('customerName').value.trim();
      if (!customerName) {
        alert('Nama pelanggan wajib diisi.');
        return;
      }
      customers = [{ id: Date.now(), name: customerName, phone: document.getElementById('customerPhone').value.trim() }, ...customers];
      customerForm.reset();
      render();
    });
  }

  function renderSuppliers() {
    const supplierTableBody = document.getElementById('supplierTableBody');
    const supplierForm = document.getElementById('supplierForm');
    if (!supplierTableBody || !supplierForm) return;

    let suppliers = getStoredData(storageKeys.suppliers, defaultSuppliers);

    function render() {
      saveData(storageKeys.suppliers, suppliers);
      supplierTableBody.innerHTML = suppliers.map((supplier) => `
        <tr>
          <td>${escapeHtml(supplier.name)}</td>
          <td>${escapeHtml(supplier.contact)}</td>
        </tr>
      `).join('');
    }

    render();
    supplierForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const supplierName = document.getElementById('supplierName').value.trim();
      if (!supplierName) {
        alert('Nama supplier wajib diisi.');
        return;
      }
      suppliers = [{ id: Date.now(), name: supplierName, contact: document.getElementById('supplierContact').value.trim() }, ...suppliers];
      supplierForm.reset();
      render();
    });
  }

  initProducts();
  initAdmin();
});
