/* ELEMENTS */

let inputData =
document.getElementById("inputData");

let fromType =
document.getElementById("fromType");

let toType =
document.getElementById("toType");

let result =
document.getElementById("result");

/* EVENTS */

inputData.addEventListener(
"input",
convertData
);

fromType.addEventListener(
"change",
convertData
);

toType.addEventListener(
"change",
convertData
);

/* CONVERT */

function convertData(){

  let value =
  Number(inputData.value);

  if(!value){

    result.innerHTML =
    "Result";

    return;
  }

  let bytes = 0;

  /* TO BYTE */

  switch(fromType.value){

    case "bit":

      bytes = value / 8;

      break;

    case "byte":

      bytes = value;

      break;

    case "kb":

      bytes = value * 1024;

      break;

    case "mb":

      bytes = value * 1024 * 1024;

      break;

    case "gb":

      bytes = value * 1024 * 1024 * 1024;

      break;

    case "tb":

      bytes = value * 1024 * 1024 * 1024 * 1024;

      break;

  }

  let output = 0;

  let unit = "";

  /* FROM BYTE */

  switch(toType.value){

    case "bit":

      output = bytes * 8;

      unit = "Bit";

      break;

    case "byte":

      output = bytes;

      unit = "Byte";

      break;

    case "kb":

      output = bytes / 1024;

      unit = "KB";

      break;

    case "mb":

      output = bytes / (1024 * 1024);

      unit = "MB";

      break;

    case "gb":

      output = bytes / (1024 * 1024 * 1024);

      unit = "GB";

      break;

    case "tb":

      output = bytes / (1024 * 1024 * 1024 * 1024);

      unit = "TB";

      break;

  }

  result.innerHTML =

  `
  <h2>

    ${output.toFixed(6)}

    ${unit}

  </h2>

  <p>

    ${fromType.value.toUpperCase()}

    ➜

    ${toType.value.toUpperCase()}

  </p>
  `;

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