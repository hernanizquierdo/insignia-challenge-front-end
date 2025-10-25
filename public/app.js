document.addEventListener("DOMContentLoaded", () => {
  const guestTableDiv = document.getElementById("guest-table-list");

  // Load guests from backend
  async function loadGuests() {
    try {
      const response = await axios.get("/api/guests");
      const guests = response.data;

      // Render as table (simple HTML)
      guestTableDiv.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Address</th>
              <th>Phone</th><th>allergies</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${guests
              .map(
                (g) => `
              <tr>
                <td>${g.id}</td>
                <td>${g.name}</td>
                <td>${g.emailAddress}</td>
                <td>${g.address}</td>
                <td>${g.phoneNumber}</td>
                <td>${g.allergies.length}</td>
                <td><button onclick="goToAllergiePage(${g.id})">VIEW</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
    } catch (err) {
      console.error("Failed to load guests", err);
    }
  }

  function goToGuestPage(id) {
    window.location.href = `/addAllergies?guest=${id}`;
    }
    window.goToAllergiePage = goToGuestPage;

  // Expose functions globally so AngularJS can call them
  window.loadGuests = loadGuests;

  window.saveGuest = async function (guest) {
    try {
      await axios.post("/api/guests", guest);
      await loadGuests(); // Refresh table after save
    } catch (err) {
      console.error("Failed to add guest", err);
      throw err;
    }
  };

  // Initial load
  loadGuests();
});