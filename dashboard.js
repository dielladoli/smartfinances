document.addEventListener("DOMContentLoaded", () => {
  fetch("session_check.php")
    .then(res => res.json())
    .then(data => {
      const isGuest = data.guest;
      const username = data.username || "Guest";
      document.getElementById("welcomeMessage").textContent = `Welcome ${username}!`;

      if (!isGuest) {
        document.getElementById("transactionForm").style.display = "block";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("loginReturnBtn").style.display = "none";
      } else {
        document.getElementById("transactionForm").style.display = "none";
        document.getElementById("logoutBtn").style.display = "none";
        document.getElementById("loginReturnBtn").style.display = "inline-block";

        const restricted = ["Profile", "History", "Reports"];
        document.querySelectorAll("aside ul li").forEach(li => {
          if (restricted.some(r => li.textContent.includes(r))) {
            li.style.pointerEvents = "none";
            li.style.opacity = 0.4;
          }
        });
      }

      loadCategories();
    });

  setupCalculators();
  setupTransactionForm();
});

// Load Categories and Subcategories
function loadCategories() {
  const mainCategory = document.getElementById("mainCategory");
  const subCategory = document.getElementById("subCategory");

  if (!mainCategory || !subCategory) return;

  const categories = {
    "🏠 Living Expenses": ["Rent", "Utilities", "Phone", "Insurance"],
    "🍽️ Food & Beverages": ["Groceries", "Takeout"],
    "🚗 Transportation": ["Fuel", "Public Transport"],
    "👗 Personal Items & Fashion": ["Clothes", "Shoes"],
    "🧘‍♂️ Health & Wellness": ["Gym", "Medication"],
    "📚 Education & Self-Development": ["Tuition", "Books"],
    "🛠️ Subscriptions & Services": ["Streaming", "Cloud"],
    "🎉 Entertainment & Leisure": ["Events", "Movies"],
    "✈️ Travel & Vacations": ["Flights", "Hotels"],
    "💻 Tech & Gadgets": ["Phones", "Laptops"],
    "🐾 Pets": ["Food", "Vet"],
    "🧾 Financial & Legal": ["Loans", "Credit Cards"],
    "🛍️ Miscellaneous": ["Gifts", "Tips"]
  };

  for (let category in categories) {
    let opt = document.createElement("option");
    opt.value = category;
    opt.textContent = category;
    mainCategory.appendChild(opt);
  }

  mainCategory.addEventListener("change", () => {
    subCategory.innerHTML = "";
    const selected = mainCategory.value;
    categories[selected].forEach(sub => {
      let subOpt = document.createElement("option");
      subOpt.value = sub;
      subOpt.textContent = sub;
      subCategory.appendChild(subOpt);
    });
  });

  mainCategory.dispatchEvent(new Event("change"));
}

// Handle Transactions
function setupTransactionForm() {
  const form = document.getElementById("transactionFormElement");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("mainCategory").value;
    const subcategory = document.getElementById("subCategory").value;
    const amount = document.getElementById("amountInput").value;

    if (!amount || amount <= 0) {
      document.getElementById("transactionMessage").textContent = "Please enter a valid amount.";
      return;
    }

    fetch("transactions_backend.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&amount=${encodeURIComponent(amount)}`
    })
      .then(res => res.text())
      .then(msg => {
        document.getElementById("transactionMessage").textContent = msg;
        document.getElementById("amountInput").value = "";
      });
  });
}

// Interest + Investment
function setupCalculators() {
  const interestForm = document.getElementById("interestForm");
  const investmentForm = document.getElementById("investmentForm");

  if (interestForm) {
    interestForm.addEventListener("submit", e => {
      e.preventDefault();
      const p = parseFloat(document.getElementById("principal").value);
      const r = parseFloat(document.getElementById("rate").value);
      const t = parseFloat(document.getElementById("time").value);
      const result = (p && r && t) ? (p * r * t) / 100 : null;
      document.getElementById("interestResult").textContent =
        result !== null ? `Interest: €${result.toFixed(2)}` : "Please fill all fields.";
    });
  }

  if (investmentForm) {
    investmentForm.addEventListener("submit", e => {
      e.preventDefault();
      const initial = parseFloat(document.getElementById("initial").value);
      const monthly = parseFloat(document.getElementById("monthly").value);
      const rate = parseFloat(document.getElementById("investRate").value);
      const years = parseFloat(document.getElementById("investYears").value);

      if (initial && rate && years) {
        const future = initial * Math.pow(1 + rate / 100, years) +
          monthly * ((Math.pow(1 + rate / 100, years) - 1) / (rate / 100));
        document.getElementById("investmentResult").textContent = `Estimated Value: €${future.toFixed(2)}`;
      } else {
        document.getElementById("investmentResult").textContent = "Please fill all fields.";
      }
    });
  }
}

// Load internal sections
function loadSection(section) {
  fetch(`${section}.html`)
    .then(res => res.text())
    .then(html => {
      const container = document.getElementById("mainContent");
      container.innerHTML = html;

      // After HTML is injected, load the corresponding script
      let script = document.createElement("script");

      if (section === "profile") {
        script.src = "profile.js";
        script.onload = () => {
          if (typeof setupProfileForm === "function") {
            setupProfileForm();
          }
        };
      } else if (section === "budget") {
        script.src = "budget.js";
        script.onload = () => {
          if (typeof setupBudgetForm === "function") {
            setupBudgetForm();
          }
        };
      } else if (section === "history") {
        script.src = "history.js";
      } else if (section === "reports") {
        script.src = "reports.js";
      } else {
        return; // no script to load
      }

      // Avoid duplicate scripts by removing previous one if any
      const existing = document.querySelector(`script[src="${script.src}"]`);
      if (existing) existing.remove();

      document.body.appendChild(script);
    })
    .catch(error => {
      console.error(`Error loading ${section}.html:`, error);
    });
}




// Home
function goHome() {
  window.location.href = "dashboard.html";
}

// Logout
function logout() {
  fetch("logout.php")
    .then(() => window.location.href = "index.html");
}
