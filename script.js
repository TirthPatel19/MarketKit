    // Search
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (query) {
        alert("You searched for: " + query);
      }
    });

    // Cart counter
    const cartBtn = document.querySelector(".nav-icons button[title='Cart']");
    let cartCount = 0;

    document.querySelectorAll(".add-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        cartCount++;
        cartBtn.querySelector(".badge").textContent = cartCount;
        alert("Item added to cart!");
      });
    });