const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const result = document.getElementById("result");

// Currency codes (you can expand this list)
const currencies = ["INR", "USD", "EUR", "GBP", "JPY", "CAD", "AUD"];

function populateCurrencyDropdowns() {
  currencies.forEach(code => {
    const option1 = new Option(code, code);
    const option2 = new Option(code, code);
    fromCurrency.add(option1);
    toCurrency.add(option2);
  });

  // Default values
  fromCurrency.value = "INR";
  toCurrency.value = "USD";
}

async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (from === to) {
    alert("Please select different currencies for conversion.");
  fromCurrency.value = "INR";
  toCurrency.value = "USD";
    return;
  }

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    result.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    result.innerText = "Failed to fetch conversion rate.";
  }
}

populateCurrencyDropdowns();
