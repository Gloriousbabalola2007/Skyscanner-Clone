document
  .getElementById("flight-search-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const depart = document.getElementById("depart-date").value;
    const ret = document.getElementById("return-date").value;

    // Redirect to results with search params
    window.location.href = `results.html?from=${from}&to=${to}&depart=${depart}&return=${ret}`;
  });



  function displayResults() {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from");
  const to = params.get("to");
  const depart = params.get("depart");
  const ret = params.get("return");

  const container = document.getElementById("results-container");
  container.innerHTML = `
    <h3>Showing flights from ${from} to ${to}</h3>
    <p>Depart: ${depart} | Return: ${ret || "N/A"}</p>
    <div class="flight-card">
      <p><strong>Example Airline</strong></p>
      <p>${from} → ${to}</p>
      <p>Price: $140</p>
    </div>
  `;
}





const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.parentElement;

    item.classList.toggle("active");
  });
});









const destinations = [
  {
    city: "Lagos",
    price: "₦29,769",
    image: "https://source.unsplash.com/600x400/?lagos,city"
  },
  {
    city: "Abuja",
    price: "₦43,486",
    image: "https://source.unsplash.com/600x400/?abuja,city"
  },
  {
    city: "Port Harcourt",
    price: "₦77,188",
    image: "https://source.unsplash.com/600x400/?port-harcourt,river"
  }
];

const grid = document.getElementById("resultsGrid");

if (grid) {
  destinations.forEach((item) => {
    const card = document.createElement("div");
    card.className = "result-card";

    card.innerHTML = `
      <div class="card-image" style="background-image:url('${item.image}')"></div>
      <div class="card-body">
        <h3>${item.city}</h3>
        <p>Flights</p>
        <remember>Hotels · 4 stars</p>
        <div class="card-footer">
          <span>${item.price}</span>
          <a href="#">Explore flights ↗</a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}
