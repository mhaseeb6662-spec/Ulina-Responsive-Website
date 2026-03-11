
  const filterLinks = document.querySelectorAll(".catagories a");
  const products = document.querySelectorAll(".row.g-4 .col-md-3");

  filterLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();

      // active class
      filterLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");

      products.forEach(product => {
        if (filter === "all") {
          product.style.display = "block";
        } else {
          if (product.classList.contains(filter)) {
            product.style.display = "block";
          } else {
            product.style.display = "none";
          }
        }
      });
    });
  });

  // sticky navbar
   window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".main-navbar");

    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
  
  
