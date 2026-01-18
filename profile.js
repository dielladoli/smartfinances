function loadProfileData() {
  fetch("profile_backend.php")
    .then(res => res.json())
    .then(data => {
      const income = parseFloat(data.balance || 0);
      const spent = parseFloat(data.spent || 0);

      let net = income - spent;
      let debt = 0;

      if (net < 0) {
        debt = Math.abs(net);
        net = 0;
      }

      document.getElementById("balance").textContent = `€${net.toFixed(2)}`;
      document.getElementById("credit").textContent = `€${debt.toFixed(2)}`;
    })
    .catch(() => {
      document.getElementById("balance").textContent = "Error.";
      document.getElementById("credit").textContent = "Error.";
    });
}

function setupProfileForm() {
  document.getElementById("addBtn").addEventListener("click", () => {
    const amount = parseFloat(document.getElementById("incomeAmount").value);
    if (amount > 0) {
      const body = new URLSearchParams();
      body.append("add_income", amount);
      fetch("profile_backend.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      })
        .then(res => res.text())
        .then(msg => {
          document.getElementById("incomeMessage").textContent = msg;
          document.getElementById("incomeAmount").value = "";
          loadProfileData();
        })
        .catch(err => {
          document.getElementById("incomeMessage").textContent = "Error: " + err;
        });
    }
  });
  loadProfileData();
}