const dishes = [
  {
    id: 1,
    name: 'Charred Peach Bruschetta',
    category: 'Starters',
    price: 12,
    description: 'Toasted sourdough with blistered peach, basil cream, and balsamic glaze.',
    ingredients: 'Sourdough, peach, basil, ricotta, balsamic glaze',
    prepTime: '10 min',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    reviews: 128,
    popularity: 95,
    chefSpecial: true,
  },
  {
    id: 2,
    name: 'Truffle Parmesan Fries',
    category: 'Starters',
    price: 10,
    description: 'Crisp fries tossed in truffle oil and parmesan with roasted garlic aioli.',
    ingredients: 'Potatoes, parmesan, truffle oil, garlic aioli',
    prepTime: '12 min',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 94,
    popularity: 90,
    chefSpecial: false,
  },
  {
    id: 3,
    name: 'Smoked Tomato Soup',
    category: 'Starters',
    price: 9,
    description: 'Slow-simmered tomato soup finished with smoked cream and herbs.',
    ingredients: 'Tomatoes, cream, smoked paprika, basil',
    prepTime: '8 min',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 76,
    popularity: 82,
    chefSpecial: false,
  },
  {
    id: 4,
    name: 'Goat Cheese Croquettes',
    category: 'Starters',
    price: 11,
    description: 'Golden croquettes with creamy goat cheese and a sweet chili dip.',
    ingredients: 'Goat cheese, breadcrumbs, chili dip, herbs',
    prepTime: '14 min',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    reviews: 61,
    popularity: 80,
    chefSpecial: false,
  },
  {
    id: 5,
    name: 'Roasted Beet Salad',
    category: 'Starters',
    price: 13,
    description: 'Candy beets, whipped feta, and candied walnuts on baby greens.',
    ingredients: 'Beets, feta, walnuts, greens, honey vinaigrette',
    prepTime: '10 min',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 83,
    popularity: 85,
    chefSpecial: false,
  },
  {
    id: 6,
    name: 'Herb Roasted Chicken',
    category: 'Mains',
    price: 24,
    description: 'Tender chicken with roasted vegetables and lemon herb jus.',
    ingredients: 'Chicken, potatoes, carrots, parsley, lemon',
    prepTime: '22 min',
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    reviews: 144,
    popularity: 98,
    chefSpecial: true,
  },
  {
    id: 7,
    name: 'Seared Salmon Fillet',
    category: 'Mains',
    price: 28,
    description: 'Pan-seared salmon with saffron potatoes and white wine beurre blanc.',
    ingredients: 'Salmon, potatoes, butter, white wine, herbs',
    prepTime: '18 min',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 111,
    popularity: 92,
    chefSpecial: false,
  },
  {
    id: 8,
    name: 'Wild Mushroom Ravioli',
    category: 'Mains',
    price: 22,
    description: 'House-made ravioli with wild mushrooms and sage butter.',
    ingredients: 'Pasta, mushrooms, sage, butter, parmesan',
    prepTime: '16 min',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 97,
    popularity: 89,
    chefSpecial: false,
  },
  {
    id: 9,
    name: 'Grilled Steak Frites',
    category: 'Mains',
    price: 31,
    description: 'Premium steak with rosemary fries and peppercorn sauce.',
    ingredients: 'Beef, fries, peppercorn sauce, rosemary',
    prepTime: '20 min',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    reviews: 134,
    popularity: 97,
    chefSpecial: true,
  },
  {
    id: 10,
    name: 'Stuffed Eggplant Skillet',
    category: 'Mains',
    price: 20,
    description: 'Baked eggplant layered with lentils, tomato, and herbed yogurt.',
    ingredients: 'Eggplant, lentils, tomato, yogurt, herbs',
    prepTime: '15 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    reviews: 58,
    popularity: 78,
    chefSpecial: false,
  },
  {
    id: 11,
    name: 'Honey Pistachio Tart',
    category: 'Desserts',
    price: 10,
    description: 'Buttery tart shell filled with honey cream and pistachio crunch.',
    ingredients: 'Butter, honey, pistachio, cream',
    prepTime: '9 min',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 88,
    popularity: 86,
    chefSpecial: false,
  },
  {
    id: 12,
    name: 'Vanilla Bean Panna Cotta',
    category: 'Desserts',
    price: 9,
    description: 'Silky panna cotta with macerated berries and vanilla bean.',
    ingredients: 'Cream, vanilla bean, berries, sugar',
    prepTime: '7 min',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 71,
    popularity: 84,
    chefSpecial: false,
  },
  {
    id: 13,
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 11,
    description: 'Warm chocolate center with vanilla bean ice cream.',
    ingredients: 'Chocolate, butter, flour, vanilla ice cream',
    prepTime: '8 min',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    reviews: 120,
    popularity: 96,
    chefSpecial: true,
  },
  {
    id: 14,
    name: 'Berry Pavlova',
    category: 'Desserts',
    price: 12,
    description: 'Crisp meringue shell with whipped cream and summer berries.',
    ingredients: 'Egg whites, cream, berries, sugar',
    prepTime: '8 min',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 91,
    popularity: 88,
    chefSpecial: false,
  },
  {
    id: 15,
    name: 'Caramel Affogato',
    category: 'Desserts',
    price: 8,
    description: 'Vanilla gelato drowned in warm espresso and caramel drizzle.',
    ingredients: 'Gelato, espresso, caramel, cocoa',
    prepTime: '5 min',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 68,
    popularity: 81,
    chefSpecial: false,
  },
];

const STORAGE_KEYS = {
  cart: 'luna-cart',
  favorites: 'luna-favorites',
  reservations: 'luna-reservations',
};

const timeSlots = ['12:00 PM', '1:00 PM', '2:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'];
const maxTablesPerSlot = 4;

const state = {
  category: 'all',
  search: '',
  sort: 'popular',
  cart: loadStorage(STORAGE_KEYS.cart, []),
  favorites: loadStorage(STORAGE_KEYS.favorites, []),
  modalQuantity: 1,
  activeDishId: null,
};

const elements = {
  menuGrid: document.getElementById('menuGrid'),
  search: document.getElementById('searchDishes'),
  category: document.getElementById('filterCategory'),
  sort: document.getElementById('sortDishes'),
  cartToggle: document.getElementById('cartToggle'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  closeCart: document.getElementById('closeCart'),
  cartItems: document.getElementById('cartItems'),
  cartCount: document.getElementById('cartCount'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartTax: document.getElementById('cartTax'),
  cartTotal: document.getElementById('cartTotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  paymentBtn: document.getElementById('paymentBtn'),
  modal: document.getElementById('dishModal'),
  closeModal: document.getElementById('closeModal'),
  modalImage: document.getElementById('modalImage'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  modalDescription: document.getElementById('modalDescription'),
  modalIngredients: document.getElementById('modalIngredients'),
  modalPrep: document.getElementById('modalPrep'),
  modalRating: document.getElementById('modalRating'),
  modalReviews: document.getElementById('modalReviews'),
  modalQuantity: document.getElementById('modalQuantity'),
  modalFavorite: document.getElementById('modalFavorite'),
  addToCartBtn: document.getElementById('addToCartBtn'),
  reservationForm: document.getElementById('reservationForm'),
  reservationDate: document.getElementById('reservationDate'),
  reservationTime: document.getElementById('reservationTime'),
  reservationNotes: document.getElementById('reservationNotes'),
  guestName: document.getElementById('guestName'),
  guestEmail: document.getElementById('guestEmail'),
  guestPhone: document.getElementById('guestPhone'),
  guestCount: document.getElementById('guestCount'),
  availabilityNote: document.getElementById('availabilityNote'),
  availabilityList: document.getElementById('availabilityList'),
  toastContainer: document.getElementById('toastContainer'),
  loader: document.getElementById('pageLoader'),
  year: document.getElementById('year'),
};

function loadStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

function closeDrawer() {
  elements.cartDrawer.classList.remove('open');
  elements.cartBackdrop.classList.remove('open');
}

function openDrawer() {
  elements.cartDrawer.classList.add('open');
  elements.cartBackdrop.classList.add('open');
}

function openModal(dishId) {
  const dish = dishes.find((item) => item.id === dishId);
  if (!dish) return;

  state.activeDishId = dishId;
  state.modalQuantity = 1;
  elements.modalImage.src = dish.image;
  elements.modalImage.alt = dish.name;
  elements.modalTitle.textContent = dish.name;
  elements.modalPrice.textContent = `$${dish.price.toFixed(2)}`;
  elements.modalDescription.textContent = dish.description;
  elements.modalIngredients.textContent = dish.ingredients;
  elements.modalPrep.textContent = dish.prepTime;
  elements.modalRating.textContent = `★ ${dish.rating}`;
  elements.modalReviews.textContent = `${dish.reviews} reviews`;
  elements.modalQuantity.textContent = state.modalQuantity;
  elements.modalFavorite.textContent = state.favorites.includes(dishId) ? '♥' : '♡';
  elements.modalFavorite.classList.toggle('active', state.favorites.includes(dishId));
  elements.modal.classList.add('open');
  elements.modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  elements.modal.classList.remove('open');
  elements.modal.setAttribute('aria-hidden', 'true');
}

function getFilteredDishes() {
  const search = state.search.toLowerCase();
  const filtered = dishes.filter((dish) => {
    const matchesCategory = state.category === 'all' || dish.category === state.category;
    const matchesSearch = dish.name.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  return filtered.sort((a, b) => {
    if (state.sort === 'price-low') return a.price - b.price;
    if (state.sort === 'price-high') return b.price - a.price;
    return b.popularity - a.popularity;
  });
}

function renderMenu() {
  const visibleDishes = getFilteredDishes();

  if (!visibleDishes.length) {
    elements.menuGrid.innerHTML = '<div class="empty-state">No dishes match your search.</div>';
    return;
  }

  elements.menuGrid.innerHTML = visibleDishes
    .map((dish) => {
      const favoriteActive = state.favorites.includes(dish.id) ? 'active' : '';
      return `
        <article class="dish-card" data-id="${dish.id}">
          <div class="dish-image-wrap">
            <img src="${dish.image}" alt="${dish.name}" />
            ${dish.chefSpecial ? '<span class="badge">Chef’s Special</span>' : ''}
            <button class="favorite-btn ${favoriteActive}" data-favorite="${dish.id}" aria-label="Favorite ${dish.name}">♥</button>
          </div>
          <div class="dish-card-body">
            <div class="dish-card-top">
              <span>${dish.category}</span>
              <span>★ ${dish.rating}</span>
            </div>
            <h3 class="dish-title">${dish.name}</h3>
            <p>${dish.description}</p>
            <div class="dish-footer">
              <span class="price">$${dish.price.toFixed(2)}</span>
              <button class="view-btn" type="button">Quick View</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function addDishToCart(dishId, quantity = 1) {
  const existing = state.cart.find((item) => item.id === dishId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ id: dishId, quantity });
  }
  saveStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast('Added to order');
}

function updateCartItem(dishId, delta) {
  const item = state.cart.find((entry) => entry.id === dishId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== dishId);
  }
  saveStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeCartItem(dishId) {
  state.cart = state.cart.filter((item) => item.id !== dishId);
  saveStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast('Removed from order');
}

function renderCart() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCount.textContent = cartCount;

  if (!state.cart.length) {
    elements.cartItems.innerHTML = '<div class="empty-state">Your cart is empty.</div>';
    elements.cartSubtotal.textContent = '$0.00';
    elements.cartTax.textContent = '$0.00';
    elements.cartTotal.textContent = '$0.00';
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => {
    const dish = dishes.find((entry) => entry.id === item.id);
    return sum + (dish ? dish.price * item.quantity : 0);
  }, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  elements.cartTax.textContent = `$${tax.toFixed(2)}`;
  elements.cartTotal.textContent = `$${total.toFixed(2)}`;

  elements.cartItems.innerHTML = state.cart.map((item) => {
    const dish = dishes.find((entry) => entry.id === item.id);
    if (!dish) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-top">
          <strong>${dish.name}</strong>
          <span>$${(dish.price * item.quantity).toFixed(2)}</span>
        </div>
        <div class="cart-actions">
          <button data-action="decrease" data-id="${dish.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${dish.id}">+</button>
          <button data-action="remove" data-id="${dish.id}">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleFavorite(dishId) {
  if (state.favorites.includes(dishId)) {
    state.favorites = state.favorites.filter((id) => id !== dishId);
  } else {
    state.favorites.push(dishId);
  }
  saveStorage(STORAGE_KEYS.favorites, state.favorites);
  renderMenu();
  if (state.activeDishId === dishId) {
    elements.modalFavorite.textContent = state.favorites.includes(dishId) ? '♥' : '♡';
    elements.modalFavorite.classList.toggle('active', state.favorites.includes(dishId));
  }
}

function setReservationDate(dateValue) {
  const dateInput = elements.reservationDate;
  if (!dateValue) {
    dateInput.value = '';
    return;
  }
  const selectedDate = new Date(`${dateValue}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) {
    dateInput.value = '';
    showToast('Please select a future date.');
    return;
  }
  renderAvailability(dateValue);
}

function renderAvailability(dateValue) {
  const reservations = loadStorage(STORAGE_KEYS.reservations, []);
  const selectedDate = dateValue || elements.reservationDate.value;
  if (!selectedDate) {
    elements.availabilityNote.textContent = 'Select a date to view time availability.';
    elements.availabilityList.innerHTML = '';
    elements.reservationTime.innerHTML = '<option value="">Select a time</option>';
    return;
  }

  elements.availabilityNote.textContent = `Live availability for ${selectedDate}`;

  const slotsMarkup = timeSlots.map((slot) => {
    const booked = reservations.filter((reservation) => reservation.date === selectedDate && reservation.time === slot).length;
    const remaining = maxTablesPerSlot - booked;
    const isAvailable = remaining > 0;
    return `
      <div class="availability-pill ${isAvailable ? '' : 'disabled'}">
        <strong>${slot}</strong>
        <span>${isAvailable ? `${remaining} tables left` : 'Fully booked'}</span>
      </div>
    `;
  }).join('');

  elements.availabilityList.innerHTML = slotsMarkup;

  elements.reservationTime.innerHTML = `<option value="">Select a time</option>${timeSlots.map((slot) => {
    const booked = reservations.filter((reservation) => reservation.date === selectedDate && reservation.time === slot).length;
    const remaining = maxTablesPerSlot - booked;
    return `<option value="${slot}" ${remaining <= 0 ? 'disabled' : ''}>${slot}${remaining > 0 ? ` (${remaining} tables left)` : ' (Fully booked)'}</option>`;
  }).join('')}`;
}

function handleReservationSubmit(event) {
  event.preventDefault();

  const reservations = loadStorage(STORAGE_KEYS.reservations, []);
  const dateValue = elements.reservationDate.value;
  const timeValue = elements.reservationTime.value;

  if (!dateValue || !timeValue) {
    showToast('Please choose a date and a time slot.');
    return;
  }

  const booked = reservations.filter((reservation) => reservation.date === dateValue && reservation.time === timeValue).length;
  if (booked >= maxTablesPerSlot) {
    showToast('That time is fully booked. Please choose another time.');
    renderAvailability(dateValue);
    return;
  }

  const newReservation = {
    fullName: elements.guestName.value.trim(),
    email: elements.guestEmail.value.trim(),
    phone: elements.guestPhone.value.trim(),
    date: dateValue,
    time: timeValue,
    guests: elements.guestCount.value,
    notes: elements.reservationNotes.value.trim(),
  };

  reservations.push(newReservation);
  saveStorage(STORAGE_KEYS.reservations, reservations);
  elements.reservationForm.reset();
  elements.guestCount.value = '2';
  elements.availabilityNote.textContent = 'Reservation confirmed. We look forward to welcoming you.';
  showToast('Reservation confirmed!');
  renderAvailability(dateValue);
}

function setupEvents() {
  elements.search.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderMenu();
  });

  elements.category.addEventListener('change', (event) => {
    state.category = event.target.value;
    renderMenu();
  });

  elements.sort.addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderMenu();
  });

  elements.menuGrid.addEventListener('click', (event) => {
    const card = event.target.closest('.dish-card');
    if (!card) return;

    const favoriteButton = event.target.closest('[data-favorite]');
    if (favoriteButton) {
      event.stopPropagation();
      toggleFavorite(Number(favoriteButton.getAttribute('data-favorite')));
      return;
    }

    const viewButton = event.target.closest('.view-btn');
    if (viewButton) {
      event.stopPropagation();
      openModal(Number(card.getAttribute('data-id')));
      return;
    }

    openModal(Number(card.getAttribute('data-id')));
  });

  elements.cartToggle.addEventListener('click', openDrawer);
  elements.closeCart.addEventListener('click', closeDrawer);
  elements.cartBackdrop.addEventListener('click', closeDrawer);
  elements.cartItems.addEventListener('click', (event) => {
    const actionButton = event.target.closest('button[data-action]');
    if (!actionButton) return;
    const action = actionButton.getAttribute('data-action');
    const dishId = Number(actionButton.getAttribute('data-id'));
    if (action === 'increase') updateCartItem(dishId, 1);
    if (action === 'decrease') updateCartItem(dishId, -1);
    if (action === 'remove') removeCartItem(dishId);
  });

  elements.checkoutBtn.addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Your cart is empty.');
      return;
    }
    state.cart = [];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    closeDrawer();
    showToast('Order confirmed. Your food is being prepared.');
  });

  elements.paymentBtn.addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Add dishes to your cart first.');
      return;
    }
    showToast('Secure payment is ready. Connect your preferred gateway.');
  });

  elements.closeModal.addEventListener('click', closeModal);
  elements.modal.addEventListener('click', (event) => {
    if (event.target === elements.modal) closeModal();
  });

  elements.modalFavorite.addEventListener('click', () => {
    if (state.activeDishId) toggleFavorite(state.activeDishId);
  });

  document.querySelector('.qty-btn[data-action="decrease"]')?.addEventListener('click', () => {
    if (state.modalQuantity > 1) {
      state.modalQuantity -= 1;
      elements.modalQuantity.textContent = state.modalQuantity;
    }
  });

  document.querySelector('.qty-btn[data-action="increase"]')?.addEventListener('click', () => {
    state.modalQuantity += 1;
    elements.modalQuantity.textContent = state.modalQuantity;
  });

  elements.addToCartBtn.addEventListener('click', () => {
    if (state.activeDishId) {
      addDishToCart(state.activeDishId, state.modalQuantity);
      closeModal();
    }
  });

  elements.reservationDate.addEventListener('change', (event) => setReservationDate(event.target.value));
  elements.reservationForm.addEventListener('submit', handleReservationSubmit);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      closeDrawer();
    }
  });

  const toggleButton = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggleButton && navLinks) {
    toggleButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggleButton.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggleButton.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function initialize() {
  elements.year.textContent = new Date().getFullYear();
  const today = new Date();
  const todayValue = today.toISOString().split('T')[0];
  elements.reservationDate.min = todayValue;
  elements.reservationDate.value = todayValue;
  renderAvailability(todayValue);
  renderMenu();
  renderCart();
  setupEvents();
  setTimeout(() => elements.loader.classList.add('hidden'), 600);
}

initialize();
