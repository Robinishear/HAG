const WHATSAPP_NUMBER = "8801757121627"; 
const SMS_NUMBER = "01757121627"; 

const PRODUCTS = [
  {
    name: "HBC সেরা মিক্স আচার",
    package: "১ মাসের প্যাকেজ",
    description: "✨ ১০০% খাঁটি স্বাদ ও ফ্রি হোম ডেলিভারি",
    price: 250,
    image: "sera-achar.jpeg",
  },
];

function formatPrice(value) {
  return `৳${Number(value).toFixed(2)}`;
}

function renderProducts() {
  const productList = document.getElementById("productList");
  if (!productList) return;

  productList.innerHTML = PRODUCTS.map(
    (product, index) => `
      <label class="product">
        <input
          type="radio"
          name="product"
          value="${product.name}"
          data-price="${product.price}"
          data-image="${product.image}"
          data-package="${product.package}"
          data-description="${product.description}"
          ${index === 0 ? "checked" : ""}
        >
        <img src="public/${product.image}" alt="${product.name}" class="product-media">
        <div class="pinfo">
          <strong>${product.name} - ${product.package}</strong>
          <p class="pdesc">${product.description}</p>
          <span class="price">${formatPrice(product.price)}</span>
        </div>
      </label>
    `,
  ).join("");

  document.querySelectorAll('input[name="product"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      updatePreviewFromSelected();
      updateSelectedVisual();
    });
  });
}

function updatePreviewFromSelected() {
  const sel = document.querySelector('input[name="product"]:checked');
  if (!sel) return;
  const name = sel.value;
  const price = Number(sel.dataset.price || 0);
  const image = sel.dataset.image;

  const previewImg = document.getElementById("previewImg");
  const previewName = document.getElementById("previewName");
  const previewPrice = document.getElementById("previewPrice");
  const subtotalPrice = document.getElementById("subtotalPrice");
  const totalPrice = document.getElementById("totalPrice");
  const confirmBtn = document.getElementById("confirmBtn");

  let imgPath = image || "";
  if (imgPath && !(imgPath.startsWith("/") || imgPath.startsWith("http") || imgPath.startsWith("public/"))) {
    imgPath = `public/${imgPath}`;
  }
  
  if (previewImg && imgPath) previewImg.src = imgPath;
  if (previewName) previewName.textContent = name;
  const formattedPrice = formatPrice(price);
  if (previewPrice) previewPrice.textContent = formattedPrice;
  if (subtotalPrice) subtotalPrice.textContent = formattedPrice;
  if (totalPrice) totalPrice.textContent = formattedPrice;
  if (confirmBtn) confirmBtn.textContent = `অর্ডার কনফার্ম করুন ${formattedPrice}`;
}

function updateSelectedVisual() {
  document.querySelectorAll("label.product").forEach((l) => {
    l.classList.remove("selected");
    const old = l.querySelectorAll(".check");
    old.forEach((n) => n.remove());
  });

  const sel = document.querySelector('input[name="product"]:checked');
  if (!sel) return;
  const parent = sel.closest("label.product");
  if (parent) {
    parent.classList.add("selected");
    const badge = document.createElement("span");
    badge.className = "check";
    badge.textContent = "✓";
    parent.appendChild(badge);
  }
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const customerName = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim().replace(/\s+/g, "");
  const address = document.getElementById("address").value.trim();
  const sel = document.querySelector('input[name="product"]:checked');

  if (!sel) return alert("❌ দয়া করে একটি প্রোডাক্ট বেছে নিন");

  const product = sel.value;
  const price = Number(sel.dataset.price || 0);
  const productPackage = sel.dataset.package || "";

  const msg = `🛍️ অর্ডার রিকোয়েস্ট!\nপ্রোডাক্ট: ${product}\nপ্যাকেজ: ${productPackage}\nনাম: ${customerName}\nফোন: ${phone}\nঠিকানা: ${address}\nমোট: ${formatPrice(price)}`;

  const userChoice = confirm("আপনি কি WhatsApp-এ অর্ডার পাঠাতে চান?\n\n(যদি WhatsApp না থাকে তবে 'Cancel' ক্লিক করুন, SMS ওপেন হবে)");

  if (userChoice) {
    const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
    window.location.href = waUrl;
  } else {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const smsUrl = isIOS 
      ? `sms:${SMS_NUMBER}&body=${encodeURIComponent(msg)}` 
      : `sms:${SMS_NUMBER}?body=${encodeURIComponent(msg)}`;
    
    window.location.href = smsUrl;
  }
});

renderProducts();
updatePreviewFromSelected();
updateSelectedVisual();