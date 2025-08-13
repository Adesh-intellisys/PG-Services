function searchPG() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const listings = document.querySelectorAll(".card");
    
    listings.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(input)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  function filterPGs() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".card");
  
    cards.forEach(card => {
      const city = card.getAttribute("data-city").toLowerCase();
      if (city.includes(input) || input === "") {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }
  
  // Toggle menu for mobile
document.getElementById('mobile-menu').addEventListener('click', function () {
  document.getElementById('navbar-links').classList.toggle('active');
});

document.getElementById('mobile-menu').addEventListener('click', () => {
  document.getElementById('navbar-links').classList.toggle('active');
});
