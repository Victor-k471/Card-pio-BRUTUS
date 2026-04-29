// ========================
// CONFIGURAÇÃO
// ========================
const WHATSAPP_NUMBER = "5511977391808"; // Substitua pelo número real

// ========================
// ESTADO DO CARRINHO
// ========================
let cart = [];

// ========================
// NAVEGAÇÃO POR ABAS
// ========================
function showSection(id, btn) {
  document
    .querySelectorAll(".content-section")
    .forEach((s) => s.classList.remove("active"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
}

// ========================
// CARRINHO — ADICIONAR ITEM
// ========================
function addToCart(name, price, btn) {
  const existing = cart.find((i) => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  // Animação do botão
  btn.classList.add("added");
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> Adicionado!';
  setTimeout(() => {
    btn.classList.remove("added");
    btn.innerHTML = original;
  }, 1200);

  updateCart();
  showToast(`${name} adicionado! 🔥`);
}

// ========================
// CARRINHO — ATUALIZAR UI
// ========================
function updateCart() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  // Badge do ícone
  const badge = document.getElementById("cartBadge");
  badge.textContent = count;
  badge.classList.toggle("show", count > 0);

  // Botão flutuante
  const cta = document.getElementById("floatCta");
  const ctaText = document.getElementById("floatCtaText");
  cta.classList.toggle("show", count > 0);
  ctaText.textContent = `Ver pedido (${count}) • R$ ${total.toFixed(2).replace(".", ",")}`;

  // Total no drawer
  document.getElementById("cartTotal").textContent =
    `R$ ${total.toFixed(2).replace(".", ",")}`;

  renderCartItems();
}

// ========================
// CARRINHO — RENDERIZAR ITENS
// ========================
function renderCartItems() {
  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-bag-shopping"></i>
        Nenhum item ainda.<br>Adicione algo gostoso! 😋
      </div>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace(".", ",")}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)"><i class="fas fa-minus"></i></button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)"><i class="fas fa-plus"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

// ========================
// CARRINHO — ALTERAR QUANTIDADE
// ========================
function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCart();
}

// ========================
// CARRINHO — ABRIR / FECHAR
// ========================
function toggleCart() {
  document.getElementById("cartOverlay").classList.toggle("open");
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById("cartOverlay")) toggleCart();
}

// ========================
// TOAST DE FEEDBACK
// ========================
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2000);
}

// ========================
// ENVIAR PEDIDO VIA WHATSAPP
// ========================
function sendWhatsApp() {
  if (cart.length === 0) {
    showToast("Adicione itens ao pedido primeiro!");
    return;
  }

  const mesa = document.getElementById("mesaInput").value;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  let msg = " *BRUTUS BURGER — Novo Pedido*  \n\n";
  cart.forEach((i) => {
    msg += `• ${i.name} x${i.qty} — R$ ${(i.price * i.qty).toFixed(2).replace(".", ",")}\n`;
  });

  if (mesa) {
    msg += ` Mesa: ${mesa}\n\n`;
  } else {
    msg += " Mesa: Não informada\n\n";
  }

  msg += "\n\n_Pedido enviado pelo cardápio digital _";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

//=====================
//HORA DE FUNCIONAMENTO
//=====================

function verificarStatus() {
  const agora = new Date();
  const hora = agora.getHours();

  const statusDiv = document.getElementById("status-loja");
  const texto = document.getElementById("texto-status");

  const abertura = 17;
  const fechamento = 24;

  if (hora >= abertura && hora < fechamento) {
    texto.innerText = "Aberto agora • Entrega 30–45 min";
    statusDiv.classList.add("aberto");
    statusDiv.classList.remove("fechado");
  } else {
    let horasFaltando;

    if (hora < abertura) {
      horasFaltando = abertura - hora;
    } else {
      horasFaltando = 24 - hora + abertura;
    }

    texto.innerText = `Fechado • Abre às 17:00 (${horasFaltando}h)`;
    statusDiv.classList.add("fechado");
    statusDiv.classList.remove("aberto");
  }
}

verificarStatus();
setInterval(verificarStatus, 60000);
