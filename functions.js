// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        menuToggle.classList.toggle('active');
    });
}

// ===== CARRINHO =====
let cart = [];
const cartBadge = document.querySelector('.cart-badge');
const toast = document.getElementById('toast');
let toastTimeout;

// Atualiza badge
function updateCartBadge() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
        cartBadge.textContent = total;
        cartBadge.style.transform = 'scale(1.4)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    }
}

// Toast
function showToast(message) {
    if (toastTimeout) clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Adicionar ao carrinho
document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        const existing = cart.find((item) => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        updateCartBadge();
        showToast(`✨ ${name} adicionado ao carrinho`);
    });
});

// ===== FAVORITAR =====
document.querySelectorAll('.favorite-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
        const isFavorite = btn.classList.contains('active');
        const productCard = btn.closest('.product-card');
        const productName = productCard?.querySelector('.product-name')?.textContent || 'Produto';

        if (isFavorite) {
            showToast(`♡ ${productName} adicionado aos favoritos`);
        } else {
            showToast(`♡ ${productName} removido dos favoritos`);
        }

        // Animação do coração
        btn.style.transform = 'scale(1.4)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 200);
    });
});

// ===== NEWSLETTER =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        if (input.value.trim()) {
            showToast(`📬 Inscrição confirmada! Segredos a caminho.`);
            input.value = '';
        }
    });
}

// ===== SCROLL ANIMATION (opcional) =====
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll(
        '.product-card, .category-card, .testimonial-card'
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        { threshold: 0.1 }
    );

    cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
        observer.observe(card);
    });
});

// ===== LOG =====
console.log('✨ Afrodite Secrets — Luxo que revela segredos ✨');