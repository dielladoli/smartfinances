function loadReportChart() {
    fetch("reports_backend.php")
      .then(res => res.json())
      .then(data => {
        if (!data.labels || data.labels.length === 0) {
          document.getElementById("reportsSection").innerHTML += "<p>No data to show.</p>";
          return;
        }
  
        const ctx = document.getElementById("spendingPieChart").getContext("2d");
  
        new Chart(ctx, {
          type: "pie",
          data: {
            labels: data.labels,
            datasets: [{
              data: data.values,
              backgroundColor: generateColors(data.labels.length),
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                position: 'right',
              },
            }
          }
        });
      })
      .catch(() => {
        document.getElementById("reportsSection").innerHTML += "<p>Error loading chart data.</p>";
      });
  }
  
  function generateColors(count) {
    const colors = [
      '#FF6384', '#36A2EB', '#FFCE56', '#8A2BE2',
      '#00FA9A', '#FF4500', '#20B2AA', '#D2691E',
      '#6495ED', '#DC143C', '#FFD700', '#7B68EE'
    ];
    return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
  }
  
  // ✅ Run it immediately (after HTML loads)
  loadReportChart();
  