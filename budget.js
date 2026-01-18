function setupBudgetForm() {
    const form = document.getElementById("budgetForm");
    const result = document.getElementById("budgetResult");
  
    if (!form || !result) {
      console.warn("Budget form or result element not found.");
      return;
    }
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let total = 0;
  
      const inputs = form.querySelectorAll("input[type='number']");
      inputs.forEach((input) => {
        const value = parseFloat(input.value);
        total += isNaN(value) ? 0 : value;
      });
  
      result.textContent = `Estimated Budget Needed: €${total.toFixed(2)}`;
    });
  
    console.log("✅ Budget form is ready.");
  }
  
  // This ensures the function is ready even if the script is loaded separately
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupBudgetForm);
  } else {
    setupBudgetForm();
  }
  