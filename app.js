/* ==========================================================================
   CAMPUS EATS - INTERACTIVE FOOD DATABASE
   ========================================================================== */
const FOODS_DATA = [
  {
    id: "com_ga_xoi_mo",
    name: "Cơm Gà Xối Mỡ Giòn Rụm",
    restaurant: "Tiệm Cơm Sinh Viên B10",
    category: "rice",
    rating: 4.8,
    baseDistance: 0.6, /* Base distance from kitchen to school center in km */
    price: 35000,
    oldPrice: 42000,
    excerpt: "Đùi gà chiên xối mỡ vàng giòn rụm bên ngoài, thịt mọng ngọt bên trong, cơm rang vàng tơi.",
    description: "Món ăn nạp năng lượng số 1 cho các bạn sinh viên mùa thi cử. Chiếc đùi gà góc tư siêu to khổng lồ được xối mỡ trực tiếp liên tục giúp lớp da giòn bóng bẩy nhưng thịt vẫn mềm ngọt mọng nước. Đi kèm cơm rang áp chảo hạt tơi dẻo, đồ chua thanh mát chống ngấy và bát canh sườn hành lá nóng hổi.",
    image: "assets/com_ga_xoi_mo.png",
    sizes: { M: 0, L: 10000 },
    toppings: [
      { name: "Thêm Trứng Ốp La Ròng Đào", price: 5000 },
      { name: "Thêm Đùi Gà Góc Tư", price: 22000 },
      { name: "Thêm Kim Chi Hàn Quốc", price: 5000 }
    ]
  },
  {
    id: "bun_cha_bach_khoa",
    name: "Bún Chả Cựu Sinh Viên HUST",
    restaurant: "Bún Chả Sinh Viên Cổng TĐN",
    category: "noodle",
    rating: 4.9,
    baseDistance: 0.3,
    price: 30000,
    oldPrice: 35000,
    excerpt: "Chả viên nướng sả quạt than thơm điếc mũi ăn kèm đu đủ giòn sần sật và nước mắm chua ngọt.",
    description: "Suất bún chả đầy đặn giá cực hạt dẻ của quán bún chả gia truyền hơn 10 năm tại cổng Trần Đại Nghĩa. Từng viên thịt và dải ba chỉ tươi ngon được ướp mật ong, sả băm rồi quạt than hoa đỏ lửa thơm lừng góc phố. Nước mắm pha nhạt ấm nóng kẹo tỏi ớt, thả thêm đu đủ xanh giòn giòn cùng đĩa bún tươi ngập mặt.",
    image: "assets/bun_cha.png",
    sizes: { M: 0, L: 8000 },
    toppings: [
      { name: "Thêm Chả Viên Quạt Than", price: 8000 },
      { name: "Thêm Nem Hải Sản Giòn Rụm", price: 10000 },
      { name: "Thêm Bún Sợi Nhỏ", price: 3000 }
    ]
  },
  {
    id: "tra_sua_thai_xanh",
    name: "Trà Sữa Thái Xanh Full Topping",
    restaurant: "Đô Thị Trà Sữa SV Bách Khoa",
    category: "drink",
    rating: 4.7,
    baseDistance: 0.4,
    price: 20000,
    oldPrice: 25000,
    excerpt: "Vị trà đậm đà thanh mát quyện cùng sữa béo ngậy, ngập tràn trân châu đen và pudding trứng.",
    description: "Ly trà sữa size khổng lồ 700ml siêu to giúp sảng khoái tỉnh táo tức thì trong giờ tự học tại thư viện. Lá trà xanh Thái chính hiệu ủ nhiệt độ chuẩn để giữ được hương thơm ngát thanh tao, lắc quyện kem sữa béo ngậy ngào ngạt. Đi kèm trân châu đen dai dẻo ngọt lịm, pudding trứng vàng mịn tan chảy.",
    image: "assets/tra_sua_thai_xanh.png",
    sizes: { M: 0, L: 5000 },
    toppings: [
      { name: "Gấp Đôi Trân Châu Đen", price: 4000 },
      { name: "Thêm Pudding Trứng Mịn Màng", price: 5000 },
      { name: "Thêm Thạch Dừa Giòn Ngọt", price: 3000 }
    ]
  },
  {
    id: "banh_mi_chao_b10",
    name: "Bánh Mì Chảo Đặc Biệt KTX B10",
    restaurant: "Tiệm Bánh Mì Chảo Parabol",
    category: "snack",
    rating: 4.6,
    baseDistance: 0.8,
    price: 25000,
    oldPrice: 30000,
    excerpt: "Sốt cà chua đậm đà xèo xèo cùng pate gan béo ngậy, xúc xích và hai trứng lòng đào.",
    description: "Một chảo bánh mì đầy ụ nhân cho bữa xế sảng khoái ngập tràn năng lượng. Chảo gang nóng bốc khói có pate gan rim béo bùi tự làm, xúc xích rán khứa hoa, lạp xưởng tươi cắt lát, hai quả trứng ốp lòng đỏ chảy sánh quyện cùng nước sốt cà chua đỏ óng chua ngọt cực kỳ cuốn. Ăn kèm một chiếc bánh mì đặc ruột giòn tan.",
    image: "assets/banh_mi_chao.png",
    sizes: { M: 0, L: 7000 },
    toppings: [
      { name: "Thêm Pate Gan Béo Bùi", price: 6000 },
      { name: "Thêm Xúc Xích Đức Khứa Hoa", price: 7000 },
      { name: "Thêm Trứng Ốp La", price: 5000 }
    ]
  },
  {
    id: "mi_cay_hai_san",
    name: "Mì Cay SV Hải Sản Cấp Độ",
    restaurant: "Mì Cay Sinh Viên Tạ Quang Bửu",
    category: "noodle",
    rating: 4.8,
    baseDistance: 1.1,
    price: 40000,
    oldPrice: 48000,
    excerpt: "Sợi mì Hàn Quốc dai giòn sần sật trong nước dùng kim chi cay nồng cùng tôm, mực, viên thả lẩu.",
    description: "Thách thức mọi cấp độ cay nồng cùng lũ bạn thân sau giờ tan học căng thẳng. Tô mì cay nghi ngút khói bao gồm sợi mì ramen Hàn Quốc nhập khẩu vàng óng dai sần sật, mực ống cắt khoanh giòn sần sật, tôm tươi lột vỏ, chả cá xoắn và nấm kim châm thanh ngọt. Nước dùng chua cay đậm đà, được nêm nếm theo khẩu vị trẻ trung.",
    image: "assets/mi_cay_hai_san.png",
    sizes: { M: 0, L: 10000 },
    toppings: [
      { name: "Thêm Bò Viên Thả Lẩu", price: 6000 },
      { name: "Thêm Xúc Xích Đức", price: 7000 },
      { name: "Thêm Phô Mai Mozzarella Kéo Sợi", price: 8000 }
    ]
  },
  {
    id: "tra_dao_cam_sa",
    name: "Trà Đào Cam Sả Mát Lạnh Đã Thèm",
    restaurant: "Đô Thị Trà Sữa SV Bách Khoa",
    category: "drink",
    rating: 4.5,
    baseDistance: 0.4,
    price: 18000,
    oldPrice: 22000,
    excerpt: "Sự kết hợp hoàn hảo giữa trà đào thơm dịu, cam vàng tươi mọng nước và hương sả nồng ấm giải nhiệt.",
    description: "Giải nhiệt ngày hè nắng nóng oi bức trên giảng đường Đại học. Nước trà đào thơm dịu nhẹ được pha chế từ nước sả tươi đun lọc kỹ càng, lắc lạnh cùng nước cam vàng mọng nước đầy vitamin C tăng cường sức đề kháng. Đi kèm 3 lát đào hộp ngâm dày dặn giòn ngọt cắn sần sật.",
    image: "assets/tra_dao_cam_sa.png",
    sizes: { M: 0, L: 4000 },
    toppings: [
      { name: "Thêm Đào Miếng Ngâm Đường", price: 5000 },
      { name: "Thêm Hạt Chia Hữu Cơ", price: 3000 },
      { name: "Thêm Thạch Trái Cây Hỗn Hợp", price: 4000 }
    ]
  },
  {
    id: "khoai_tay_lac_pho_mai",
    name: "Khoai Tây Chiên Lắc Bột Phô Mai",
    restaurant: "Ăn Vặt Cú Đêm Cổng Giải Phóng",
    category: "snack",
    rating: 4.4,
    baseDistance: 1.4,
    price: 15000,
    oldPrice: 18000,
    excerpt: "Khoai tây cắt múi cau chiên giòn rụm bên ngoài xốp mịn bên trong, phủ đẫm lớp phô mai cam mặn ngọt.",
    description: "Món ăn vặt lai rai khoái khẩu không thể thiếu trong các buổi làm bài tập nhóm học khuya. Từng củ khoai tây tươi xắt miếng múi cau dày dặn chiên ngập dầu giòn rụm, vàng ươm, sau đó lắc đều tay cùng bột phô mai nhập khẩu cao cấp cho hương thơm nức béo ngậy. Ăn kèm sốt tương cà tương ớt pha mayonnaise cực ngon béo.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    sizes: { M: 0, L: 5000 },
    toppings: [
      { name: "Lắc Thêm Bột Phô Mai", price: 3000 },
      { name: "Thêm Xốt Phô Mai Tan Chảy", price: 5000 }
    ]
  },
  {
    id: "com_tam_suon_trung",
    name: "Cơm Tấm Sườn Bì Trứng Ốp La",
    restaurant: "Tiệm Cơm Sinh Viên B10",
    category: "rice",
    rating: 4.8,
    baseDistance: 0.6,
    price: 32000,
    oldPrice: 38000,
    excerpt: "Đĩa cơm tấm dẻo tơi ăn kèm sườn cốt lết nướng mật ong thơm lừng, bì heo giòn và nước mắm kẹo tỏi ớt.",
    description: "Đậm vị miền Nam ngay giữa lòng thủ đô dành cho các bạn trẻ ưa khám phá ẩm thực. Gạo tấm dẻo bùi tơi hạt, ăn cùng miếng sườn heo cốt lết tẩm ướp sốt ngũ vị hương mật ong nướng vàng xém trên lò than. Rưới mỡ hành béo ngậy giòn tóp mỡ, bì trộn thính gạo rang dai nhẹ, ốp la tròng đỏ tan chảy và nước mắm kẹo ngọt chua thanh tỏi ớt băm nhuyễn.",
    image: "assets/com_tam_suon_bi.png",
    sizes: { M: 0, L: 8000 },
    toppings: [
      { name: "Thêm Sườn Cốt Lết Nướng", price: 15000 },
      { name: "Thêm Bì Trộn Thính Gạo", price: 5000 },
      { name: "Thêm Chả Trứng Chưng", price: 6000 }
    ]
  }
];

/* Campus Landmarks Distances configuration multiplier */
const CAMPUS_HUBS = {
  KTX_B10: { name: "Ký túc xá B10 (Dorm B10)", distFactor: 0.8 },
  TV_TQB: { name: "Thư viện Tạ Quang Bửu", distFactor: 1.2 },
  GD_D3: { name: "Giảng đường D3-D5", distFactor: 0.5 },
  C_PARABOL: { name: "Cổng Parabol Giải Phóng", distFactor: 1.5 },
  C_TDN: { name: "Cổng Trần Đại Nghĩa", distFactor: 0.4 },
  NHA_TD: { name: "Nhà thi đấu Bách Khoa", distFactor: 1.0 }
};

/* ==========================================================================
   APP STATES
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("campusEatsCart")) || [];
let activeCategory = "all";
let searchQuery = "";
let selectedLocationKey = "TV_TQB";
let selectedFood = null;
let selectedToppings = [];
let selectedQty = 1;
let appliedPromo = null; /* { code: 'SVNEW', type: 'flat', value: 20000, minSubtotal: 40000 } */

/* ==========================================================================
   INITIALIZATION & SYSTEM DOM READY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderFoodsGrid();
  updateCartBadge();
  setupNavScroll();
  
  // Sync selected location from selector if any
  const locationSelect = document.getElementById("campusLocationSelect");
  if (locationSelect) {
    selectedLocationKey = locationSelect.value;
  }
});

/* ==========================================================================
   THEME MANAGER (DARK / LIGHT STYLE SWITCH)
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem("campusTheme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButtonIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("campusTheme", newTheme);
  updateThemeButtonIcon(newTheme);
  showToast(`Chuyển sang giao diện ${newTheme === 'dark' ? 'Tối' : 'Sáng'} thành công!`);
}

function updateThemeButtonIcon(theme) {
  const icon = document.querySelector("#themeToggleBtn i");
  if (!icon) return;
  if (theme === "dark") {
    icon.className = "fas fa-sun";
    icon.style.color = "#FFB100";
  } else {
    icon.className = "fas fa-moon";
    icon.style.color = "var(--text-muted)";
  }
}

/* ==========================================================================
   CAMPUS HUB LOCATION LOGIC
   ========================================================================== */
function updateCampusLocation() {
  const locationSelect = document.getElementById("campusLocationSelect");
  if (!locationSelect) return;
  
  selectedLocationKey = locationSelect.value;
  const hub = CAMPUS_HUBS[selectedLocationKey];
  
  showToast(`Đã đổi địa điểm nhận: ${hub.name}`);
  
  // Re-render foods grid to update distances
  renderFoodsGrid();
  // Recalculate cart delivery fee
  updateCartCalculator();
}

/* ==========================================================================
   LIVE FOODS CARD RENDERER & LIVE FILTERING ENGINE
   ========================================================================== */
function renderFoodsGrid() {
  const grid = document.getElementById("foodsGrid");
  if (!grid) return;
  
  // Get filtered items
  const filtered = FOODS_DATA.filter(food => {
    const categoryMatch = activeCategory === "all" || food.category === activeCategory;
    const searchMatch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        food.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        food.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });
  
  // Quick fade out
  grid.style.opacity = "0.2";
  grid.style.transform = "translateY(5px)";
  grid.style.transition = "all 0.25s ease";
  
  setTimeout(() => {
    grid.innerHTML = "";
    
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="grid-empty-state">
          <i class="fas fa-cookie-bite"></i>
          <h3>Không tìm thấy món ăn nào</h3>
          <p>Hãy thử gõ từ khóa khác hoặc chuyển sang danh mục thực đơn khác nhé!</p>
        </div>
      `;
      grid.style.opacity = "1";
      grid.style.transform = "translateY(0)";
      return;
    }
    
    filtered.forEach(food => {
      // Distance calculation based on active campus hub selection multiplier
      const calculatedDistance = (food.baseDistance * CAMPUS_HUBS[selectedLocationKey].distFactor).toFixed(1);
      
      const card = document.createElement("article");
      card.className = "glass-card food-card";
      card.innerHTML = `
        <div class="food-card-img-wrap">
          <div class="food-card-tags">
            <span class="badge badge-promo"><i class="fas fa-percentage"></i> SIÊU ĐỒNG GIÁ</span>
            <span class="badge badge-freeship"><i class="fas fa-shipping-fast"></i> FREESHIP SV</span>
          </div>
          <img src="${food.image}" alt="${food.name}" class="food-card-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'">
          <div class="tag-btn-add" onclick="openFoodModal('${food.id}')" title="Tùy chọn toppings & thêm">
            <i class="fas fa-plus"></i>
          </div>
        </div>
        <div class="food-card-body">
          <span class="restaurant-label"><i class="fas fa-store"></i> ${food.restaurant}</span>
          <h3 class="food-card-title">${food.name}</h3>
          <p class="food-card-excerpt">${food.excerpt}</p>
          
          <div class="price-container" style="margin-bottom: 12px;">
            <span class="price-current">${formatPrice(food.price)}</span>
            <span class="price-old">${formatPrice(food.oldPrice)}</span>
          </div>
          
          <div class="food-card-meta">
            <span class="meta-ratings"><i class="fas fa-star"></i> ${food.rating}</span>
            <span class="meta-distance"><i class="fas fa-motorcycle"></i> ${calculatedDistance} km (${(calculatedDistance * 6).toFixed(0)} phút)</span>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
    
    grid.style.opacity = "1";
    grid.style.transform = "translateY(0)";
  }, 200);
}

function filterCategory(category, buttonElement) {
  activeCategory = category;
  
  // Sync button elements visual states
  document.querySelectorAll(".category-pill").forEach(pill => {
    pill.classList.remove("active");
  });
  if (buttonElement) {
    buttonElement.classList.add("active");
  }
  
  renderFoodsGrid();
}

function handleSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;
  
  searchQuery = searchInput.value;
  renderFoodsGrid();
}

function triggerSearchFocus() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.focus();
  }
}

/* ==========================================================================
   INTERACTIVE FOOD CUSTOMIZATION MODAL (GLASSPOP) LOGIC
   ========================================================================== */
function openFoodModal(foodId) {
  const food = FOODS_DATA.find(f => f.id === foodId);
  if (!food) return;
  
  selectedFood = food;
  selectedQty = 1;
  selectedToppings = [];
  
  const backdrop = document.getElementById("foodModalBackdrop");
  const modalImg = document.getElementById("modalFoodImg");
  const modalTitle = document.getElementById("modalFoodTitle");
  const modalDesc = document.getElementById("modalFoodDesc");
  const toppingsList = document.getElementById("modalToppingsList");
  const qtyVal = document.getElementById("modalQtyValue");
  
  if (!backdrop || !modalImg || !modalTitle || !modalDesc || !toppingsList || !qtyVal) return;
  
  // Load basic attributes
  modalImg.src = food.image;
  modalTitle.textContent = food.name;
  modalDesc.textContent = food.description;
  qtyVal.textContent = selectedQty;
  
  // Reset Size Radio Selection to Medium M by default
  const mediumRadio = document.querySelector('input[name="foodSize"][value="M"]');
  if (mediumRadio) mediumRadio.checked = true;
  
  // Fill toppings checkboxes dynamically
  toppingsList.innerHTML = "";
  if (food.toppings.length === 0) {
    document.getElementById("toppingsGroupWrapper").style.display = "none";
  } else {
    document.getElementById("toppingsGroupWrapper").style.display = "block";
    food.toppings.forEach((top, index) => {
      const item = document.createElement("label");
      item.className = "option-item";
      item.innerHTML = `
        <div class="option-item-left">
          <input type="checkbox" name="foodTopping" value="${index}" onchange="toggleToppingSelection(${index}, this)">
          <span>${top.name}</span>
        </div>
        <span class="option-item-price">+${formatPrice(top.price)}</span>
      `;
      toppingsList.appendChild(item);
    });
  }
  
  // Open the backdrop in full style
  backdrop.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent main scroll
  
  updateModalPrice();
}

function closeFoodModal() {
  const backdrop = document.getElementById("foodModalBackdrop");
  if (backdrop) backdrop.classList.remove("active");
  document.body.style.overflow = ""; // Resume scroll
}

function toggleToppingSelection(toppingIdx, checkbox) {
  const topping = selectedFood.toppings[toppingIdx];
  if (checkbox.checked) {
    selectedToppings.push(topping);
  } else {
    selectedToppings = selectedToppings.filter(t => t.name !== topping.name);
  }
  updateModalPrice();
}

function adjustModalQty(val) {
  selectedQty += val;
  if (selectedQty < 1) selectedQty = 1;
  
  const qtyVal = document.getElementById("modalQtyValue");
  if (qtyVal) qtyVal.textContent = selectedQty;
  
  updateModalPrice();
}

function updateModalPrice() {
  if (!selectedFood) return;
  
  // Base Price
  let singleItemPrice = selectedFood.price;
  
  // Size factor
  const selectedSizeRadio = document.querySelector('input[name="foodSize"]:checked');
  if (selectedSizeRadio && selectedSizeRadio.value === "L") {
    singleItemPrice += selectedFood.sizes.L;
  }
  
  // Add Toppings costs
  const toppingsSum = selectedToppings.reduce((total, t) => total + t.price, 0);
  singleItemPrice += toppingsSum;
  
  // Quantity Multiply
  const totalPrice = singleItemPrice * selectedQty;
  
  // Display total
  const displaySpan = document.getElementById("modalTotalPriceDisplay");
  if (displaySpan) {
    displaySpan.textContent = formatPrice(totalPrice);
  }
}

/* ==========================================================================
   CART OPERATIONS & STATE SYNCS
   ========================================================================== */
function addFoodToCart() {
  if (!selectedFood) return;
  
  // Determine chosen size
  const selectedSizeRadio = document.querySelector('input[name="foodSize"]:checked');
  const sizeChosen = selectedSizeRadio ? selectedSizeRadio.value : "M";
  
  // Compute price of single item with sizes & toppings
  let singleUnitPrice = selectedFood.price;
  if (sizeChosen === "L") {
    singleUnitPrice += selectedFood.sizes.L;
  }
  const toppingsPriceSum = selectedToppings.reduce((sum, t) => sum + t.price, 0);
  singleUnitPrice += toppingsPriceSum;
  
  // Look for exact matches already in cart (same food, same size, same toppings)
  const isMatch = (item) => {
    if (item.id !== selectedFood.id) return false;
    if (item.size !== sizeChosen) return false;
    if (item.toppings.length !== selectedToppings.length) return false;
    // Compare toppings arrays
    const listA = item.toppings.map(t => t.name).sort();
    const listB = selectedToppings.map(t => t.name).sort();
    return listA.every((val, i) => val === listB[i]);
  };
  
  const matchingIndex = cart.findIndex(isMatch);
  
  if (matchingIndex !== -1) {
    // Increase quantity of existing match
    cart[matchingIndex].qty += selectedQty;
  } else {
    // Add new custom item configuration
    cart.push({
      cartItemId: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      id: selectedFood.id,
      name: selectedFood.name,
      restaurant: selectedFood.restaurant,
      image: selectedFood.image,
      size: sizeChosen,
      toppings: [...selectedToppings],
      qty: selectedQty,
      unitPrice: singleUnitPrice
    });
  }
  
  // Commit to storage
  syncLocalStorageCart();
  updateCartBadge();
  closeFoodModal();
  
  showToast(`Đã thêm ${selectedFood.name} vào giỏ hàng!`);
  
  // Trigger micro-bouncing animation on Cart button
  const cartBtn = document.getElementById("cartToggleBtn");
  if (cartBtn) {
    cartBtn.style.transform = "scale(1.2)";
    setTimeout(() => {
      cartBtn.style.transform = "";
    }, 300);
  }
}

function removeCartItem(cartItemId) {
  const item = cart.find(i => i.cartItemId === cartItemId);
  if (!item) return;
  
  cart = cart.filter(i => i.cartItemId !== cartItemId);
  syncLocalStorageCart();
  updateCartBadge();
  renderCart();
  
  showToast(`Đã xóa ${item.name} khỏi giỏ hàng.`);
}

function adjustCartItemQty(cartItemId, delta) {
  const index = cart.findIndex(i => i.cartItemId === cartItemId);
  if (index === -1) return;
  
  cart[index].qty += delta;
  if (cart[index].qty < 1) {
    removeCartItem(cartItemId);
    return;
  }
  
  syncLocalStorageCart();
  updateCartBadge();
  renderCart();
}

function syncLocalStorageCart() {
  localStorage.setItem("campusEatsCart", JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  
  const totalCount = cart.reduce((total, item) => total + item.qty, 0);
  badge.textContent = totalCount;
  
  if (totalCount > 0) {
    badge.classList.add("active");
  } else {
    badge.classList.remove("active");
  }
}

/* ==========================================================================
   CART DRAWER VIEW ENGINE & CALCULATOR
   ========================================================================== */
function toggleCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartDrawerBackdrop");
  if (!drawer || !backdrop) return;
  
  const isOpen = drawer.classList.contains("active");
  
  if (isOpen) {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
  } else {
    drawer.classList.add("active");
    backdrop.classList.add("active");
    renderCart();
  }
}

function renderCart() {
  const body = document.getElementById("cartDrawerBody");
  const footer = document.getElementById("cartDrawerFooter");
  if (!body || !footer) return;
  
  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty-view">
        <i class="fas fa-shopping-basket"></i>
        <p>Giỏ hàng sinh viên của bạn đang trống trơn. Hãy lướt chọn món ngon bồi bổ nhé!</p>
      </div>
    `;
    footer.style.display = "none";
    return;
  }
  
  footer.style.display = "block";
  body.innerHTML = "";
  
  cart.forEach(item => {
    const toppingsText = item.toppings.map(t => t.name).join(", ");
    const card = document.createElement("div");
    card.className = "cart-item-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" onerror="this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=150&q=80'">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <div class="cart-item-toppings">
          <strong>Kích cỡ: Size ${item.size}</strong>
          ${toppingsText ? `<br>Toppings: ${toppingsText}` : ""}
        </div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">${formatPrice(item.unitPrice * item.qty)}</span>
          
          <div class="quantity-control" style="padding: 4px; gap: 8px;">
            <div class="quantity-btn" style="width: 24px; height: 24px; font-size: 0.75rem;" onclick="adjustCartItemQty('${item.cartItemId}', -1)"><i class="fas fa-minus"></i></div>
            <div class="quantity-value" style="font-size: 0.88rem; width: 16px;">${item.qty}</div>
            <div class="quantity-btn" style="width: 24px; height: 24px; font-size: 0.75rem;" onclick="adjustCartItemQty('${item.cartItemId}', 1)"><i class="fas fa-plus"></i></div>
          </div>
        </div>
      </div>
      <div class="cart-item-remove" onclick="removeCartItem('${item.cartItemId}')" title="Xóa món này">
        <i class="far fa-trash-alt"></i>
      </div>
    `;
    body.appendChild(card);
  });
  
  updateCartCalculator();
}

function updateCartCalculator() {
  if (cart.length === 0) return;
  
  // 1. Subtotal calculation
  const subtotal = cart.reduce((total, item) => total + (item.unitPrice * item.qty), 0);
  
  // 2. Deliver cost calculation based on selected campus hub factor
  // Standard delivery base is 10k + 3k per km multiplier
  const hubFactor = CAMPUS_HUBS[selectedLocationKey].distFactor;
  // Dynamic Distance calculated based on average restaurant distance from chosen Hub
  const avgDistance = 0.8 * hubFactor;
  const deliveryDistanceText = document.getElementById("deliveryDistanceText");
  if (deliveryDistanceText) {
    deliveryDistanceText.textContent = `${avgDistance.toFixed(1)} km`;
  }
  
  let deliveryFee = Math.round((10000 + avgDistance * 5000) / 1000) * 1000;
  
  // 3. Discount calculation
  let discountAmount = 0;
  const discountRow = document.getElementById("discountRow");
  
  if (appliedPromo) {
    if (appliedPromo.code === "SVNEW" && subtotal >= appliedPromo.minSubtotal) {
      discountAmount = appliedPromo.value;
    } else if (appliedPromo.code === "CUDEM") {
      discountAmount = Math.round((subtotal * appliedPromo.value) / 1000) * 1000;
    } else if (appliedPromo.code === "FREESHIP") {
      deliveryFee = 0;
    }
  }
  
  // Render money display rows
  const subTotalEl = document.getElementById("summarySubtotal");
  const deliveryEl = document.getElementById("summaryDelivery");
  const discountEl = document.getElementById("summaryDiscount");
  const totalEl = document.getElementById("summaryTotal");
  
  if (subTotalEl) subTotalEl.textContent = formatPrice(subtotal);
  if (deliveryEl) deliveryEl.textContent = formatPrice(deliveryFee);
  
  if (discountAmount > 0 || (appliedPromo && appliedPromo.code === "FREESHIP")) {
    if (discountRow) discountRow.style.display = "flex";
    if (discountEl) {
      if (appliedPromo.code === "FREESHIP") {
        discountEl.textContent = "Freeship vận chuyển";
      } else {
        discountEl.textContent = `-${formatPrice(discountAmount)}`;
      }
    }
  } else {
    if (discountRow) discountRow.style.display = "none";
  }
  
  const finalTotal = Math.max(0, subtotal + deliveryFee - discountAmount);
  if (totalEl) totalEl.textContent = formatPrice(finalTotal);
}

/* ==========================================================================
   STUDENT PROMO CODE VALIDER
   ========================================================================== */
function applyPromoCode() {
  const promoInput = document.getElementById("promoCodeInput");
  const feedback = document.getElementById("promoFeedback");
  if (!promoInput || !feedback) return;
  
  const code = promoInput.value.trim().toUpperCase();
  const subtotal = cart.reduce((total, item) => total + (item.unitPrice * item.qty), 0);
  
  if (code === "") {
    feedback.className = "promo-applied-msg error";
    feedback.textContent = "Vui lòng điền mã coupon.";
    return;
  }
  
  if (code === "SVNEW") {
    if (subtotal < 40000) {
      feedback.className = "promo-applied-msg error";
      feedback.textContent = "Mã SVNEW chỉ áp dụng cho đơn hàng tạm tính từ 40k trở lên.";
      appliedPromo = null;
    } else {
      appliedPromo = { code: "SVNEW", type: "flat", value: 20000, minSubtotal: 40000 };
      feedback.className = "promo-applied-msg success";
      feedback.textContent = "Áp dụng mã SVNEW thành công! Giảm ngay 20k.";
    }
  } else if (code === "CUDEM") {
    appliedPromo = { code: "CUDEM", type: "percent", value: 0.15 };
    feedback.className = "promo-applied-msg success";
    feedback.textContent = "Chúc cú đêm ôn thi tốt! Áp dụng giảm 15% tổng đơn.";
  } else if (code === "FREESHIP") {
    appliedPromo = { code: "FREESHIP" };
    feedback.className = "promo-applied-msg success";
    feedback.textContent = "Sinh viên ưu tú! Đơn hàng được miễn phí giao hàng.";
  } else {
    feedback.className = "promo-applied-msg error";
    feedback.textContent = "Mã giảm giá không chính xác hoặc đã hết hạn.";
    appliedPromo = null;
  }
  
  updateCartCalculator();
}

/* ==========================================================================
   REAL-TIME DURATION PROGRESS SIMULATOR (LIVE ORDER TRACKING TIMELINE)
   ========================================================================== */
let orderTrackerTimer = null;
let simulationStep = 0;

function startOrderSimulation() {
  if (cart.length === 0) return;
  
  // 1. Close cart drawer
  toggleCartDrawer();
  
  const overlay = document.getElementById("orderTrackerOverlay");
  const trackerActive = document.getElementById("trackerActiveState");
  const trackerCeleb = document.getElementById("trackerCelebState");
  const destText = document.getElementById("trackerDestinationText");
  const orderIdText = document.getElementById("trackerOrderId");
  
  if (!overlay || !trackerActive || !trackerCeleb) return;
  
  // 2. Set static descriptions
  const hubName = CAMPUS_HUBS[selectedLocationKey].name;
  if (destText) destText.textContent = hubName;
  
  const randomId = "CE-" + Math.floor(10000 + Math.random() * 90000);
  if (orderIdText) orderIdText.textContent = "#" + randomId;
  
  // 3. Clear cart array & reset display badges
  cart = [];
  syncLocalStorageCart();
  updateCartBadge();
  
  // 4. Reveal overlay screen
  trackerActive.style.display = "block";
  trackerCeleb.classList.remove("active");
  overlay.classList.add("active");
  
  // Reset Simulation variables
  simulationStep = 0;
  setSimulationStage(0);
  
  // 5. Trigger timers sequentially representing 4 milestones
  if (orderTrackerTimer) clearInterval(orderTrackerTimer);
  
  orderTrackerTimer = setInterval(() => {
    simulationStep++;
    if (simulationStep > 3) {
      clearInterval(orderTrackerTimer);
      triggerSimulationCelebration();
    } else {
      setSimulationStage(simulationStep);
    }
  }, 4000); /* Speed run simulation: each milestone is 4 seconds */
}

function setSimulationStage(step) {
  // Timeline UI selectors
  const fillBar = document.getElementById("trackerFillBar");
  const bikeIcon = document.getElementById("trackerShipperBike");
  const statusIcon = document.getElementById("trackerStatusIcon");
  const statusTitle = document.getElementById("trackerStatusTitle");
  const statusDesc = document.getElementById("trackerStatusDesc");
  
  if (!fillBar || !bikeIcon || !statusIcon || !statusTitle || !statusDesc) return;
  
  // Fill rates per step
  const rates = [0, 33, 66, 100];
  fillBar.style.width = `${rates[step]}%`;
  bikeIcon.style.left = `${rates[step]}%`;
  
  // Deactivate all dot milestones and descriptive tags first
  for (let i = 0; i <= 3; i++) {
    const dot = document.getElementById(`dotStep${i}`);
    const txt = document.getElementById(`textStep${i}`);
    if (dot) {
      dot.className = "milestone-dot";
      if (i < step) dot.classList.add("completed");
      if (i === step) dot.classList.add("active");
    }
    if (txt) {
      txt.className = "step-desc-item";
      if (i < step) txt.classList.add("completed");
      if (i === step) txt.classList.add("active");
    }
  }
  
  // Active card content modifications
  if (step === 0) {
    statusIcon.innerHTML = `<i class="fas fa-receipt"></i>`;
    statusIcon.className = "status-card-icon pulse";
    statusTitle.textContent = "Nhà hàng đã nhận đơn...";
    statusDesc.textContent = "Đơn của bạn đã được in và bếp trưởng đang chuẩn bị nguyên liệu tươi ngon nhất.";
  } else if (step === 1) {
    statusIcon.innerHTML = `<i class="fas fa-fire"></i>`;
    statusIcon.className = "status-card-icon pulse";
    statusTitle.textContent = "Đang đun nấu sục sôi...";
    statusDesc.textContent = "Cơm chiên xối mỡ đang vàng giòn, nước sốt cà bánh mì chảo đang xèo xèo ấm cúng.";
  } else if (step === 2) {
    statusIcon.innerHTML = `<i class="fas fa-motorcycle"></i>`;
    statusIcon.className = "status-card-icon pulse";
    statusTitle.textContent = "Shipper đang giao siêu tốc...";
    statusDesc.textContent = "Shipper Nguyễn Văn Mạnh đã nhận gói đồ nóng hổi và đang tăng tốc rẽ vào cổng Trần Đại Nghĩa.";
  } else if (step === 3) {
    statusIcon.innerHTML = `<i class="fas fa-box-open"></i>`;
    statusIcon.className = "status-card-icon";
    statusTitle.textContent = "Shipper đã đến điểm hẹn!";
    statusDesc.textContent = "Vui lòng mang điện thoại và di chuyển ra khu vực cổng đón nhận hàng nóng hổi từ shipper.";
  }
}

function triggerSimulationCelebration() {
  const trackerActive = document.getElementById("trackerActiveState");
  const trackerCeleb = document.getElementById("trackerCelebState");
  const celebDestination = document.getElementById("celebDestination");
  
  if (!trackerActive || !trackerCeleb) return;
  
  trackerActive.style.display = "none";
  trackerCeleb.classList.add("active");
  if (celebDestination) {
    celebDestination.textContent = CAMPUS_HUBS[selectedLocationKey].name;
  }
  
  // Build and cascade confetti sparkles
  generateConfettiShower();
}

function generateConfettiShower() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  
  canvas.innerHTML = "";
  const colors = ["#FF6B35", "#2EC4B6", "#FFB100", "#FF3366", "#33CC66"];
  
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 3}s`;
    piece.style.animationDuration = `${1.5 + Math.random() * 2}s`;
    canvas.appendChild(piece);
  }
}

function closeOrderTracker() {
  const overlay = document.getElementById("orderTrackerOverlay");
  if (overlay) overlay.classList.remove("active");
  appliedPromo = null; // Clear coupon after order
}

/* ==========================================================================
   GLOBAL DESIGN UTILITIES
   ========================================================================== */
function formatPrice(number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(number);
}

function setupNavScroll() {
  window.addEventListener("scroll", () => {
    const header = document.getElementById("mainHeader");
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.style.position = "fixed";
    container.style.bottom = "24px";
    container.style.left = "50%";
    container.style.transform = "translateX(-50%)";
    container.style.zIndex = "9999";
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.gap = "8px";
    document.body.appendChild(container);
  }
  
  const toast = document.createElement("div");
  toast.className = "glass-panel";
  toast.style.padding = "14px 28px";
  toast.style.borderRadius = "var(--radius-full)";
  toast.style.color = "var(--text-main)";
  toast.style.fontSize = "0.92rem";
  toast.style.fontWeight = "700";
  toast.style.boxShadow = "var(--shadow-md)";
  toast.style.border = "1px solid var(--primary)";
  toast.style.transition = "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(15px)";
  toast.textContent = message;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  }, 50);
  
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}
