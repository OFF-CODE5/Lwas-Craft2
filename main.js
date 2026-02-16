
  const cards = document.querySelectorAll(".expandable-card");

  cards.forEach(card => {
    const viewBtn = card.querySelector(".view-btn");
    const closeBtn = card.querySelector(".close-btn");

    viewBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");

      card.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      card.classList.remove("active");
    });
  });

  // CLICK OUTSIDE TO CLOSE
  document.addEventListener("click", () => {
    cards.forEach(card => card.classList.remove("active"));
  });

  // Prevent closing when clicking inside the card
  cards.forEach(card => {
    card.addEventListener("click", e => e.stopPropagation());
  });



  const miniCards = document.querySelectorAll(".mini-card");

  miniCards.forEach(card => {
    card.addEventListener("click", () => {
      const product = {
        name: card.dataset.name,
        category: card.dataset.category,
        image: card.dataset.image
      };

      localStorage.setItem("selectedProduct", JSON.stringify(product));
      openProductModal(product);
    });
  });




  const modal = document.getElementById("productModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");

  function openProductModal(product) {
    modalImage.src = product.image;
    modalTitle.textContent = product.name;
    modalCategory.textContent = product.category;
    modal.classList.add("active");
  }

  document.querySelector(".modal-close").onclick =
  document.getElementById("modalCloseBtn").onclick = () => {
    modal.classList.remove("active");
  };

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.remove("active");
  });




  const productData = {
    Hats: [
      {
        name: "Classic Beanie",
        image: "images/logo/hatLogo.jpg"
      },
      {
        name: "Winter Hat",
        image: "images/logo/hatLogo.jpg"
      }
    ],
    Cardigans: [
      {
        name: "Chunky Cardigan",
        image: "images/logo/cardiganLogo.jpg"
      }
    ]
  };



  function renderProducts(category, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    productData[category].forEach(product => {
      const div = document.createElement("div");
      div.className = "mini-card";
      div.dataset.name = product.name;
      div.dataset.category = category;
      div.dataset.image = product.image;

      div.innerHTML = `
        <img src="${product.image}">
        <p>${product.name}</p>
      `;

      div.onclick = () => {
        localStorage.setItem("selectedProduct", JSON.stringify(product));
        openProductModal(product);
      };

      container.appendChild(div);
    });
  }

  renderProducts("Hats", "hatsGrid");



  document.getElementById("modalOrderBtn").addEventListener("click", () => {
    const product = JSON.parse(localStorage.getItem("selectedProduct"));

    const message = `Hello! I would like to order:\n\nProduct: ${product.name}\nCategory: ${product.category}`;
    const phone = "27712345678";

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
  });
