/* ELEMENTS */

let amount =
document.getElementById("amount");

let fromCurrency =
document.getElementById("fromCurrency");

let toCurrency =
document.getElementById("toCurrency");

let currencyResult =
document.getElementById("currencyResult");

/* EVENTS */

amount.addEventListener(
"input",
convertCurrency
);

fromCurrency.addEventListener(
"change",
convertCurrency
);

toCurrency.addEventListener(
"change",
convertCurrency
);

/* CONVERT */

async function convertCurrency(){

  if(!amount.value) return;

  try{

    let response = await fetch(

      `https://api.exchangerate-api.com/v4/latest/${fromCurrency.value}`

    );

    let data = await response.json();

    let rate =
    data.rates[toCurrency.value];

    let result =
    (amount.value * rate).toFixed(2);

    currencyResult.innerHTML =

    `
    <h2>

      ${result}
      ${toCurrency.value}

    </h2>

    <p>

      1 ${fromCurrency.value}

      =

      ${rate.toFixed(4)}

      ${toCurrency.value}

    </p>

    <p>

      Updated:
      ${data.date}

    </p>
    `;

  }

  catch{

    currencyResult.innerHTML =

    `
    <h2>

      Error Fetching Data

    </h2>
    `;

  }

}

/* THEME */

window.onload = function(){

  let theme =
  localStorage.getItem("theme");

  if(theme === "light"){

    document.body.classList.add("light");

    updateIcon("☀️");

  }

}

/* TOGGLE */

function toggleTheme(){

  document.body.classList.toggle("light");

  let isLight =
  document.body.classList.contains("light");

  if(isLight){

    localStorage.setItem(
      "theme",
      "light"
    );

    updateIcon("☀️");

  }

  else{

    localStorage.setItem(
      "theme",
      "dark"
    );

    updateIcon("🌙");

  }

}

/* ICON */

function updateIcon(icon){

  document
  .querySelector(".theme-btn")
  .innerText = icon;

}