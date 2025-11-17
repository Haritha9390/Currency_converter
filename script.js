 
    const convertBtn = document.getElementById("convertBtn");
    const result = document.getElementById("result");

    convertBtn.addEventListener("click", async () => {
      const amount = document.getElementById("amount").value;
      const from = document.getElementById("fromCurrency").value;
      const to = document.getElementById("toCurrency").value;

      if (!amount || amount <= 0) {
        result.textContent = "Please enter a valid amount!";
        result.style.color = "red";
        return;
      }

      try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await response.json();
        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);
        result.style.color = "#00e676";
        result.textContent = `${amount} ${from} = ${converted} ${to}`;
      } catch (error) {
        result.style.color = "red";
        result.textContent = "Error fetching exchange rates. Try again!";
      }
    });
  