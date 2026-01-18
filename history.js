function loadHistory() {
    fetch("history_backend.php")
      .then(response => response.json())
      .then(data => {
        const tbody = document.querySelector("#historyTable tbody");
        if (!tbody) return;
  
        tbody.innerHTML = "";
  
        if (!Array.isArray(data) || data.length === 0) {
          const row = document.createElement("tr");
          row.innerHTML = `<td colspan="4" style="text-align:center;">No transactions found.</td>`;
          tbody.appendChild(row);
        } else {
          data.forEach(tx => {
            const row = document.createElement("tr");
            row.innerHTML = `
              <td>${tx.date}</td>
              <td>${tx.category}</td>
              <td>${tx.subcategory}</td>
              <td>€${parseFloat(tx.amount).toFixed(2)}</td>
            `;
            tbody.appendChild(row);
          });
        }
      })
      .catch(err => {
        console.error("Error fetching history:", err);
        const tbody = document.querySelector("#historyTable tbody");
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">Error loading history.</td></tr>`;
        }
      });
  }
  
  // Ensure the table is there before trying to load
  document.addEventListener("DOMContentLoaded", loadHistory);
  setTimeout(loadHistory, 100); // fallback in case DOMContentLoaded missed
  