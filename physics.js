// physics.js

/* THEME */

function toggleTheme(){

  document.body.classList.toggle("light");

}

/* ================= TIME ================= */

let timeValue =
document.getElementById("timeValue");

let timeType =
document.getElementById("timeType");

let timeResult =
document.getElementById("timeResult");

timeValue.addEventListener(
"input",
convertTime
);

timeType.addEventListener(
"change",
convertTime
);

function convertTime(){

let v = Number(timeValue.value);

if(!v) return;

let sec = 0;

switch(timeType.value){

case "sec":
sec = v;
break;

case "msec":
sec = v / 1000;
break;

case "min":
sec = v * 60;
break;

case "hr":
sec = v * 3600;
break;

case "day":
sec = v * 86400;
break;

case "year":
sec = v * 31536000;
break;

}

timeResult.innerHTML =

`
Second: ${sec} s <br><br>

Millisecond: ${(sec * 1000)} ms <br><br>

Minute: ${(sec / 60).toFixed(4)} min <br><br>

Hour: ${(sec / 3600).toFixed(4)} hr <br><br>

Day: ${(sec / 86400).toFixed(6)} day <br><br>

Year: ${(sec / 31536000).toFixed(8)} year
`;

}

/* ================= LENGTH ================= */

let lengthValue =
document.getElementById("lengthValue");

let lengthType =
document.getElementById("lengthType");

let lengthResult =
document.getElementById("lengthResult");

lengthValue.addEventListener(
"input",
convertLength
);

lengthType.addEventListener(
"change",
convertLength
);

function convertLength(){

let v = Number(lengthValue.value);

if(!v) return;

let meter = 0;

switch(lengthType.value){

case "km":
meter = v * 1000;
break;

case "hm":
meter = v * 100;
break;

case "dam":
meter = v * 10;
break;

case "m":
meter = v;
break;

case "dm":
meter = v / 10;
break;

case "cm":
meter = v / 100;
break;

case "mm":
meter = v / 1000;
break;

}

lengthResult.innerHTML =

`
Kilometer:
${(meter / 1000).toFixed(6)} km <br><br>

Hectometer:
${(meter / 100).toFixed(6)} hm <br><br>

Decameter:
${(meter / 10).toFixed(6)} dam <br><br>

Meter:
${meter.toFixed(6)} m <br><br>

Decimeter:
${(meter * 10).toFixed(6)} dm <br><br>

Centimeter:
${(meter * 100).toFixed(6)} cm <br><br>

Millimeter:
${(meter * 1000).toFixed(6)} mm
`;

}

/* ================= MASS ================= */

let massValue =
document.getElementById("massValue");

let massType =
document.getElementById("massType");

let massResult =
document.getElementById("massResult");

massValue.addEventListener(
"input",
convertMass
);

massType.addEventListener(
"change",
convertMass
);

function convertMass(){

let v = Number(massValue.value);

if(!v) return;

let kg = 0;

switch(massType.value){

case "kg":
kg = v;
break;

case "g":
kg = v / 1000;
break;

case "mg":
kg = v / 1000000;
break;

}

massResult.innerHTML =

`
Kilogram:
${kg} kg <br><br>

Gram:
${(kg * 1000)} g <br><br>

Milligram:
${(kg * 1000000)} mg
`;

}

/* ================= TEMPERATURE ================= */

let tempValue =
document.getElementById("tempValue");

let tempType =
document.getElementById("tempType");

let tempResult =
document.getElementById("tempResult");

tempValue.addEventListener(
"input",
convertTemp
);

tempType.addEventListener(
"change",
convertTemp
);

function convertTemp(){

let v = Number(tempValue.value);

if(v === "") return;

let celsius = 0;

switch(tempType.value){

case "c":
celsius = v;
break;

case "f":
celsius = (v - 32) * 5/9;
break;

case "k":
celsius = v - 273.15;
break;

}

tempResult.innerHTML =

`
Celsius:
${celsius.toFixed(2)} °C <br><br>

Fahrenheit:
${((celsius * 9/5)+32).toFixed(2)} °F <br><br>

Kelvin:
${(celsius + 273.15).toFixed(2)} K
`;

}

/* ================= PRESSURE ================= */

let pressureValue =
document.getElementById("pressureValue");

let pressureType =
document.getElementById("pressureType");

let pressureResult =
document.getElementById("pressureResult");

pressureValue.addEventListener(
"input",
convertPressure
);

pressureType.addEventListener(
"change",
convertPressure
);

function convertPressure(){

let v = Number(pressureValue.value);

if(!v) return;

let pa = 0;

switch(pressureType.value){

case "pa":
pa = v;
break;

case "kpa":
pa = v * 1000;
break;

case "bar":
pa = v * 100000;
break;

}

pressureResult.innerHTML =

`
Pascal:
${pa.toFixed(4)} Pa <br><br>

KiloPascal:
${(pa / 1000).toFixed(4)} kPa <br><br>

Bar:
${(pa / 100000).toFixed(6)} bar
`;

}

/* ================= SPEED ================= */

let speedValue =
document.getElementById("speedValue");

let speedType =
document.getElementById("speedType");

let speedResult =
document.getElementById("speedResult");

speedValue.addEventListener(
"input",
convertSpeed
);

speedType.addEventListener(
"change",
convertSpeed
);

function convertSpeed(){

let v = Number(speedValue.value);

if(!v) return;

let ms = 0;

switch(speedType.value){

case "ms":
ms = v;
break;

case "kmh":
ms = v / 3.6;
break;

case "mph":
ms = v * 0.44704;
break;

}

speedResult.innerHTML =

`
Meter/Second:
${ms.toFixed(4)} m/s <br><br>

Kilometer/Hour:
${(ms * 3.6).toFixed(4)} km/h <br><br>

Mile/Hour:
${(ms / 0.44704).toFixed(4)} mph
`;

}

/* ================= ENERGY ================= */

let energyValue =
document.getElementById("energyValue");

let energyType =
document.getElementById("energyType");

let energyResult =
document.getElementById("energyResult");

energyValue.addEventListener(
"input",
convertEnergy
);

energyType.addEventListener(
"change",
convertEnergy
);

function convertEnergy(){

let v = Number(energyValue.value);

if(!v) return;

let joule = 0;

switch(energyType.value){

case "j":
joule = v;
break;

case "kj":
joule = v * 1000;
break;

case "cal":
joule = v * 4.184;
break;

}

energyResult.innerHTML =

`
Joule:
${joule.toFixed(4)} J <br><br>

KiloJoule:
${(joule / 1000).toFixed(4)} kJ <br><br>

Calorie:
${(joule / 4.184).toFixed(4)} cal
`;

}