/* ELEMENTS */

let inputNumber =
document.getElementById("inputNumber");

let fromType =
document.getElementById("fromType");

let toType =
document.getElementById("toType");

let result =
document.getElementById("result");

/* EVENTS */

inputNumber.addEventListener(
"input",
convertNumber
);

fromType.addEventListener(
"change",
convertNumber
);

toType.addEventListener(
"change",
convertNumber
);

/* CONVERT */

function convertNumber(){

  let value =
  inputNumber.value.trim();

  if(value === ""){

    result.innerHTML =
    "Result";

    return;
  }

  let decimalValue;

  try{

    switch(fromType.value){

      case "decimal":

        decimalValue =
        parseInt(value,10);

        break;

      case "binary":

        decimalValue =
        parseInt(value,2);

        break;

      case "octal":

        decimalValue =
        parseInt(value,8);

        break;

      case "hex":

        decimalValue =
        parseInt(value,16);

        break;

    }

    if(isNaN(decimalValue)){

      result.innerHTML =
      "Invalid Number";

      return;
    }

    let output = "";

    switch(toType.value){

      case "decimal":

        output =
        decimalValue.toString(10);

        break;

      case "binary":

        output =
        decimalValue.toString(2);

        break;

      case "octal":

        output =
        decimalValue.toString(8);

        break;

      case "hex":

        output =
        decimalValue
        .toString(16)
        .toUpperCase();

        break;

    }

    result.innerHTML =

    `
    <h2>

      ${output}

    </h2>

    <p>

      ${fromType.value.toUpperCase()}

      ➜

      ${toType.value.toUpperCase()}

    </p>
    `;

  }

  catch{

    result.innerHTML =
    "Conversion Error";

  }

}

/* THEME LOAD */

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