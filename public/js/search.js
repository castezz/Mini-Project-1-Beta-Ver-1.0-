document.addEventListener("DOMContentLoaded", () => {
  // DOM elements for form, input, and results container
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const resultsContainer = document.getElementById("results");

  // Modal elements references
  const modal = document.getElementById("vehicleModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalYear = document.getElementById("modalYear");
  const modalPrice = document.getElementById("modalPrice");
  const modalMileage = document.getElementById("modalMileage");
  const modalTransmission = document.getElementById("modalTransmission");
  const modalFuel = document.getElementById("modalFuel");
  const modalColor = document.getElementById("modalColor");
  const modalDescription = document.getElementById("modalDescription");
  const closeModalBtn = document.getElementById("modalClose");
  const buyBtn = document.getElementById("buyButton");

  // Preload search if query parameter exists
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";
  if (initialQuery) {
    input.value = initialQuery;
    searchVehicles(initialQuery);
  }

  // Handle form submit event
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = input.value.trim();
    searchVehicles(query);
  });

  // Fetch and filter vehicles based on query, then render results
  async function searchVehicles(query) {
    if (!query) {
      resultsContainer.innerHTML = "<p>Please enter a search term.</p>";
      return;
    }

    try {
      const response = await fetch("/api/vehicles");
      if (!response.ok) throw new Error("Failed to fetch vehicles");

      const vehicles = await response.json();

      // Filter by brand, model, year, price, mileage, transmission, fuel, color, description (case insensitive)
      const filtered = vehicles.filter((v) => {
        const q = query.toLowerCase();
        return (
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          String(v.year).includes(q) ||
          String(v.price).includes(q) ||
          String(v.mileage).includes(q) ||
          v.transmission.toLowerCase().includes(q) ||
          v.fuelType.toLowerCase().includes(q) ||
          v.color.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        resultsContainer.innerHTML = `<p>No vehicles found for "<strong>${query}</strong>".</p>`;
        return;
      }

      // Render vehicle cards
      resultsContainer.innerHTML = filtered
        .map(
          (v, i) => `
        <article class="vehicle-card" tabindex="0" aria-label="${v.brand} ${
            v.model
          } ${v.year}" data-index="${i}">
          <img src="${v.image}" alt="${v.brand} ${
            v.model
          }" class="vehicle-image" />
          <div class="vehicle-details">
            <h3 class="vehicle-model">${v.brand} ${v.model}</h3>
            <p class="vehicle-year">Year: ${v.year}</p>
            <p class="vehicle-price">$${v.price.toLocaleString()}</p>
          </div>
        </article>
      `
        )
        .join("");

      // Add event listeners to open modal on click or keyboard enter/space
      const cards = resultsContainer.querySelectorAll(".vehicle-card");
      cards.forEach((card) => {
        card.addEventListener("click", () => {
          const idx = card.dataset.index;
          showModal(filtered[idx]);
        });
        card.addEventListener("keypress", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            const idx = card.dataset.index;
            showModal(filtered[idx]);
          }
        });
      });
    } catch (error) {
      resultsContainer.innerHTML = `<p>Error loading vehicles: ${error.message}</p>`;
    }
  }

  // Show modal populated with vehicle details
  function showModal(vehicle) {
    modalImage.src = vehicle.image;
    modalImage.alt = `${vehicle.brand} ${vehicle.model}`;
    modalTitle.textContent = `${vehicle.brand} ${vehicle.model}`;
    modalYear.textContent = `Year: ${vehicle.year}`;
    modalPrice.textContent = `Price: $${vehicle.price.toLocaleString()}`;
    modalMileage.textContent = `Mileage: ${vehicle.mileage.toLocaleString()} km`;
    modalTransmission.textContent = `Transmission: ${vehicle.transmission}`;
    modalFuel.textContent = `Fuel Type: ${vehicle.fuelType}`;
    modalColor.textContent = `Color: ${vehicle.color}`;
    modalDescription.textContent = vehicle.description;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  // Close modal on close button click
  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });

  // Close modal when clicking outside modal content
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  // Alert placeholder on buy button click
  buyBtn.addEventListener("click", () => {
    alert(
      "Thank you for your interest! Purchase functionality is not implemented yet."
    );
  });
});
