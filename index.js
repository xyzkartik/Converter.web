window.onload = function(){

  let theme =
    localStorage.getItem("theme");

  if(theme === "light"){

    document.body.classList.add("light");

    updateIcon("☀️");

  }

}

function toggleTheme(){

  document.body.classList.toggle("light");

  let isLight =
    document.body.classList.contains("light");

  if(isLight){

    localStorage.setItem("theme","light");

    updateIcon("☀️");

  }

  else{

    localStorage.setItem("theme","dark");

    updateIcon("🌙");

  }

}

function updateIcon(icon){

  document
    .querySelector(".theme-btn")
    .innerText = icon;

}