// script.js - Dashboard data fetching and Chart.js visualization

// Initialize Chart.js line chart for profit history
const ctx = document.getElementById('profitChart').getContext('2d');
const profitChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [], // timestamps will be populated dynamically
    datasets: [
      {
        label: 'Lucro (R$)',
        data: [],
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: 'category', // using simple category axis (timestamp strings)
        title: { display: true, text: 'Timestamp' },
        ticks: { autoSkip: true, maxTicksLimit: 10 },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Lucro (R$)' },
      },
    },
    plugins: {
      legend: { display: true, position: 'top' },
    },
  },
});

/**
 * Fetches trade data from the configured endpoint and updates the UI.
 * The default endpoint points to the local mock JSON file, but you can replace
 * it with a remote URL that returns the same schema:
 *   [{"timestamp": "ISO8601", "profit": number, "probability": number}, ...]
 */
const DATA_ENDPOINT = 'data/mock.json'; // replace with real API URL when available

async function fetchAndUpdate() {
  try {
    const response = await fetch(DATA_ENDPOINT);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) return;

    // Assume the array is ordered by timestamp (oldest -> newest)
    const latest = data[data.length - 1];

    // Update textual UI elements
    document.getElementById('probability').textContent = `${latest.probability}%`;
    // Accuracy placeholder – you can bind a real field when your API provides it
    document.getElementById('accuracy').textContent = '--%';
    document.getElementById('lastTrade').textContent = `R$ ${latest.profit.toLocaleString('pt-BR')}`;

    // Update the chart data
    profitChart.data.labels = data.map((d) => d.timestamp);
    profitChart.data.datasets[0].data = data.map((d) => d.profit);
    profitChart.update();
  } catch (err) {
    console.error('Failed to fetch trade data:', err);
  }
}

// Initial load
fetchAndUpdate();
// Refresh every 30 seconds (30000 ms)
setInterval(fetchAndUpdate, 30000);
