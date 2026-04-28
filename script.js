/* ═══════════════════════════════════════════
   Délice Royale — script.js
   ═══════════════════════════════════════════ */

const WHATSAPP_NUMBER = "21620022521"; // ← Votre numéro WhatsApp


// ── Produits ────────────────────────────────
const produits = [
  {
    id: 1, cat: "gateau",
    emoji: "🎂", nom: "Entremet Chocolat-Praliné",
    desc: "Biscuit noisette, mousse chocolat noir Valrhona, cœur praliné croustillant, glaçage miroir.",
    prix: 48, unite: "/ pièce",
    tags: ["Signature", "Chocolat Grand Cru"],
    badge: "Signature", badgeOr: false
  },
  {
    id: 2, cat: "gateau",
    emoji: "🌸", nom: "Fraisier Belle Saison",
    desc: "Génoise moelleuse, crème mousseline à la vanille Bourbon, fraises de pays entières.",
    prix: 38, unite: "/ pièce",
    tags: ["Saisonnier", "Vanille Bourbon"]
  },
  {
    id: 3, cat: "viennois",
    emoji: "🥐", nom: "Croissant Beurre AOP",
    desc: "Feuilletage 27 tours, beurre de Charentes-Poitou, 18 heures de fermentation lente.",
    prix: 4, unite: "/ pièce",
    tags: ["Beurre AOP", "Pur feuilletage"],
    badge: "Matin", badgeOr: true
  },
  {
    id: 4, cat: "viennois",
    emoji: "🍞", nom: "Brioche Nanterre",
    desc: "Mie filante et dorée, beurre généreux, long pétrissage et pousse nocturne. Pour les matins exceptionnels.",
    prix: 9, unite: "/ pièce",
    tags: ["Boulangerie fine", "Tradition"]
  },
  {
    id: 5, cat: "chocolat",
    emoji: "🍫", nom: "Bonbons Chocolat (12 pcs)",
    desc: "Ganaches infusées au thé Earl Grey, au caramel beurre salé et à la framboise fraîche.",
    prix: 24, unite: "/ boîte",
    tags: ["Ganache", "Artisanal"],
    badge: "Coffret", badgeOr: false
  },
  {
    id: 6, cat: "chocolat",
    emoji: "🍮", nom: "Fondant Mi-Cuit",
    desc: "Coulant au chocolat 70%, cœur liquide, à réchauffer 4 minutes. Livré avec crème anglaise vanille.",
    prix: 13, unite: "/ pièce",
    tags: ["Chaud", "Express"]
  },
  {
    id: 7, cat: "macaron",
    emoji: "🫧", nom: "Boîte Macarons (8 pcs)",
    desc: "Coques lisses, garnitures maison : framboise, pistache, café, rose, citron yuzu, caramel.",
    prix: 26, unite: "/ boîte",
    tags: ["Sans gluten", "6 parfums"],
    badge: "Classique", badgeOr: true
  },
  {
    id: 8, cat: "macaron",
    emoji: "💛", nom: "Pièce Montée Macarons",
    desc: "Tour pyramidale de 24 macarons, assortiment prestige. Présentation sur présentoir doré offerte.",
    prix: 62, unite: "/ pièce",
    tags: ["Événement", "Prestige"],
    badge: "Sur commande", badgeOr: false
  },
  {
    id: 9, cat: "cupcake",
    emoji: "🧁", nom: "Cupcakes Maison (6 pcs)",
    desc: "Moelleux vanille ou chocolat, crème au beurre meringue suisse, décors en sucre soufflé.",
    prix: 18, unite: "/ boîte",
    tags: ["Fait main", "Décors sucre"]
  },
  {
    id: 10, cat: "gateau",
    emoji: "🎉", nom: "Gâteau Sur-Mesure",
    desc: "Créé selon vos souhaits : thème, couleurs, saveurs, message. Devis sous 24h après contact.",
    prix: 65, unite: "/ pièce",
    tags: ["Personnalisé", "Anniversaire", "Mariage"],
    badge: "Sur mesure", badgeOr: false
  },
  {
    id: 11, cat: "viennois",
    emoji: "🥮", nom: "Paris-Brest Individuel",
    desc: "Pâte à choux légère, crème mousseline praliné noisette, noisettes caramélisées maison.",
    prix: 8, unite: "/ pièce",
    tags: ["Classique français", "Praliné maison"],
    badge: "Favori", badgeOr: true
  },
  {
    id: 12, cat: "cupcake",
    emoji: "🌈", nom: "Cupcakes Arc-en-Ciel (6)",
    desc: "Génoise colorée en arc-en-ciel, glaçage multicolore, paillettes comestibles — pour les fêtes d'enfants.",
    prix: 20, unite: "/ boîte",
    tags: ["Enfants", "Fête", "Coloré"]
  }
];

// ── Panier ──────────────────────────────────
let panier = [];
let produitActuel = null;
let qteActuelle = 1;

// ── Render Produits ─────────────────────────
function renderProduits(filtre = "all") {
  const grid = document.getElementById("produitsGrid");
  const liste = filtre === "all" ? produits : produits.filter(p => p.cat === filtre);

  grid.innerHTML = liste.map((p, i) => `
    <div class="produit-card" style="animation-delay:${i * 0.055}s" onclick="ouvrirModal(${p.id})">
      ${p.badge ? `<span class="badge-card${p.badgeOr ? " or" : ""}">${p.badge}</span>` : ""}
      <div class="card-visuel">${p.emoji}</div>
      <div class="card-corps">
        <div class="card-categorie">${catLabel(p.cat)}</div>
        <div class="card-nom">${p.nom}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-pied">
          <div class="card-prix">${p.prix} DT <small>${p.unite}</small></div>
          <button class="card-ajout" onclick="event.stopPropagation(); ajoutRapide(${p.id})" title="Ajouter">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

function catLabel(cat) {
  const m = { gateau: "Gâteaux & Entremets", viennois: "Viennoiseries", chocolat: "Chocolats", macaron: "Macarons", cupcake: "Cupcakes" };
  return m[cat] || cat;
}

// ── Tabs ────────────────────────────────────
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProduits(btn.dataset.cat);
  });
});

// ── Modal ───────────────────────────────────
function ouvrirModal(id) {
  produitActuel = produits.find(p => p.id === id);
  if (!produitActuel) return;
  qteActuelle = 1;
  document.getElementById("mEmoji").textContent = produitActuel.emoji;
  document.getElementById("mCat").textContent    = catLabel(produitActuel.cat);
  document.getElementById("mNom").textContent    = produitActuel.nom;
  document.getElementById("mDesc").textContent   = produitActuel.desc;
  document.getElementById("mPrix").textContent   = `${produitActuel.prix} DT ${produitActuel.unite}`;
  document.getElementById("qtyNum").textContent  = qteActuelle;
  document.getElementById("mTags").innerHTML = (produitActuel.tags || []).map(t =>
    `<span class="modal-tag">${t}</span>`
  ).join("");
  document.getElementById("modalBg").classList.add("active");
  document.body.style.overflow = "hidden";
}

function fermerModal() {
  document.getElementById("modalBg").classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("modalFermer").addEventListener("click", fermerModal);
document.getElementById("modalBg").addEventListener("click", e => { if (e.target === e.currentTarget) fermerModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") fermerModal(); });

document.getElementById("qtyMinus").addEventListener("click", () => {
  if (qteActuelle > 1) qteActuelle--;
  document.getElementById("qtyNum").textContent = qteActuelle;
});
document.getElementById("qtyPlus").addEventListener("click", () => {
  qteActuelle++;
  document.getElementById("qtyNum").textContent = qteActuelle;
});
document.getElementById("modalAjouterBtn").addEventListener("click", () => {
  ajouterAuPanier(produitActuel, qteActuelle);
  fermerModal();
});

function ajoutRapide(id) {
  const p = produits.find(x => x.id === id);
  if (p) ajouterAuPanier(p, 1);
}

// ── Panier Logic ────────────────────────────
function ajouterAuPanier(prod, qte) {
  const exist = panier.find(c => c.id === prod.id);
  if (exist) exist.qte += qte;
  else panier.push({ ...prod, qte });
  updatePanier();
  showToast(`${prod.emoji}  "${prod.nom}" ajouté au panier`);
}

function retirerDuPanier(id) {
  panier = panier.filter(c => c.id !== id);
  updatePanier();
}

function updatePanier() {
  const count = panier.reduce((s, c) => s + c.qte, 0);
  document.getElementById("cartCount").textContent = count;

  const listeEl  = document.getElementById("panierListe");
  const totalEl  = document.getElementById("panierTotal");
  const montantEl = document.getElementById("totalAmount");

  if (panier.length === 0) {
    listeEl.innerHTML = `<p class="panier-vide">Votre panier est vide.<br/><small>Parcourez notre carte et ajoutez vos douceurs.</small></p>`;
    totalEl.style.display = "none";
    return;
  }

  listeEl.innerHTML = panier.map(item => `
    <div class="panier-item">
      <div class="pi-left">
        <span class="pi-emoji">${item.emoji}</span>
        <div>
          <div class="pi-nom">${item.nom}</div>
          <div class="pi-qty">× ${item.qte}</div>
        </div>
      </div>
      <div class="pi-right">
        <span class="pi-prix">${item.prix * item.qte} DT</span>
        <button class="pi-rm" onclick="retirerDuPanier(${item.id})">✕</button>
      </div>
    </div>
  `).join("");

  const total = panier.reduce((s, c) => s + c.prix * c.qte, 0);
  montantEl.textContent = `${total} DT`;
  totalEl.style.display = "flex";
}

// ── Toast ────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3200);
}

// ── Cart btn scroll ──────────────────────────
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("commande").scrollIntoView({ behavior: "smooth" });
});

// ── WhatsApp ─────────────────────────────────
function envoyerCommande() {
  if (panier.length === 0) {
    showToast("⚠️  Votre panier est vide !");
    return;
  }
  const nom     = document.getElementById("clientName").value.trim();
  const tel     = document.getElementById("clientPhone").value.trim();
  const adresse = document.getElementById("clientAddress").value.trim();
  const date    = document.getElementById("clientDate").value;
  const note    = document.getElementById("clientNote").value.trim();

  if (!nom || !tel || !adresse) {
    showToast("⚠️  Merci de remplir nom, téléphone et adresse");
    return;
  }

  const total = panier.reduce((s, c) => s + c.prix * c.qte, 0);

  let msg = ` *COMMANDE — Délice Royale *\n\n`;
  msg += ` *Nom :* ${nom}\n`;
  msg += ` *Tél :* ${tel}\n`;
  msg += ` *Adresse :* ${adresse}\n`;
  if (date) msg += ` *Date :* ${new Date(date).toLocaleDateString("fr-FR", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}\n`;
  msg += `\n *Détail :*\n${"─".repeat(28)}\n`;

  panier.forEach(item => {
    msg += `${item.emoji} *${item.nom}*\n`;
    msg += `   × ${item.qte}  →  ${item.prix * item.qte} DT\n`;
  });

  msg += `${"─".repeat(28)}\n`;
  msg += ` *Total : ${total} DT*\n`;
  if (note) msg += `\n *Remarques :* ${note}\n`;
  msg += `\n_Merci pour votre confiance — L'équipe Délice Royale✦_`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ── Scroll reveal ────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.08 });

[".savoir-card", ".commande-inner"].forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity .6s ${i * 0.1}s ease, transform .6s ${i * 0.1}s ease`;
    observer.observe(el);
  });
});

// ── Init ─────────────────────────────────────
renderProduits();
