document.addEventListener("DOMContentLoaded", () => {
  // Get brand from data attribute on body (e.g. 'chrysler')
  const brand = document.body.dataset.brand;
  const container = document.getElementById("vehicles-container");

  if (!container) return;

  // Modal elements references
  const modal = document.getElementById("vehicleModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDescription");
  const modalYear = document.getElementById("modalYear");
  const modalPrice = document.getElementById("modalPrice");
  const modalMileage = document.getElementById("modalMileage");
  const modalTransmission = document.getElementById("modalTransmission");
  const modalFuel = document.getElementById("modalFuel");
  const modalColor = document.getElementById("modalColor");
  const closeModalBtn = document.getElementById("modalClose");
  const buyBtn = document.getElementById("buyButton");

  // Fetch all vehicles from API and filter by brand (case insensitive)
  async function fetchVehicles() {
    try {
      const response = await fetch("/api/vehicles");
      if (!response.ok) throw new Error("Network response was not ok");
      const allVehicles = await response.json();

      const filtered = allVehicles.filter(
        (v) => v.brand.toLowerCase() === brand.toLowerCase()
      );

      renderVehicles(filtered);
    } catch (error) {
      container.innerHTML = `<p class="error">Failed to load vehicles: ${error.message}</p>`;
    }
  }

  // Render vehicle cards inside container
  function renderVehicles(vehicles) {
    if (vehicles.length === 0) {
      container.innerHTML = "<p>No vehicles found for this brand.</p>";
      return;
    }

    const html = vehicles
      .map(
        (v, i) => `
      <article class="vehicle-card" tabindex="0" aria-label="${v.brand} ${
          v.model
        } ${v.year}" data-index="${i}">
        <img src="${v.image}" alt="${v.brand} ${
          v.model
        }" class="vehicle-image" />
        <div class="vehicle-details">
          <h2 class="vehicle-model">${v.model}</h2>
          <p class="vehicle-price">Price: $${v.price.toLocaleString()}</p>
        </div>
      </article>
    `
      )
      .join("");

    container.innerHTML = html;

    // Add click and keyboard event to each vehicle card to open modal
    const cards = container.querySelectorAll(".vehicle-card");
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const index = card.dataset.index;
        showModal(vehicles[index]);
      });
      card.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          const index = card.dataset.index;
          showModal(vehicles[index]);
        }
      });
    });
  }

  // Show modal with vehicle details populated
  function showModal(vehicle) {
    modalImage.src = vehicle.image;
    modalImage.alt = `${vehicle.brand} ${vehicle.model}`;
    modalTitle.textContent = `${vehicle.brand} ${vehicle.model}`;
    modalDesc.innerHTML = `<i>${vehicle.description}</i>`;

    modalYear.innerHTML = `<span class="key">Year:</span> <span class="value">${vehicle.year}</span>`;
    modalPrice.innerHTML = `<span class="key">Price:</span> <span class="value">$${vehicle.price.toLocaleString()}</span>`;
    modalMileage.innerHTML = `<span class="key">Mileage:</span> <span class="value">${vehicle.mileage.toLocaleString()} km</span>`;
    modalTransmission.innerHTML = `<span class="key">Transmission:</span> <span class="value">${vehicle.transmission}</span>`;
    modalFuel.innerHTML = `<span class="key">Fuel:</span> <span class="value">${vehicle.fuelType}</span>`;
    modalColor.innerHTML = `<span class="key">Color:</span> <span class="value">${vehicle.color}</span>`;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  // Close modal on close button click
  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });

  // Show alert on buy button click (not implemented)
  buyBtn.addEventListener("click", () => {
    alert(
      "Thank you for your interest! Purchase functionality is not implemented yet."
    );
  });

  // Close modal if clicking outside modal content area
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  // Initialize by fetching vehicles
  fetchVehicles();
});
