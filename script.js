const cryptoList = document.getElementById("cryptoList");

async function fetchCryptoPrices() {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    );
    if (!response.ok) throw new Error("Failed to fetch data");

    const data = await response.json();

    cryptoList.innerHTML = data.map(coin => `
      <div class="crypto-card">
        <img src="${coin.image}" alt="${coin.name}">
        <div>
          <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
          <p>💲 Price: $${coin.current_price}</p>
          <p>📈 Market Cap: $${coin.market_cap.toLocaleString()}</p>
        </div>
      </div>
    `).join("");

  } catch (error) {
    cryptoList.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

fetchCryptoPrices();
