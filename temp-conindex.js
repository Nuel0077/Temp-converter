
const resultCel = document.getElementById("resultC")
const resultFah =  document.getElementById("resultF")
const clearBtn = document.getElementById('clearBtn')
const clearBtnCel = document.getElementById('clearBtnCel')




function toCelsius() {
    const f =
    document.getElementById("fahrenheit").value;
    if(f==="")return;
    const c = (f - 32) * 5 / 9;
  resultCel.innerText = c.toFixed(2) + "°C";
}

function toFahrenheit() {
    const c =
    document.getElementById("celsius").value;
    if(c==="")return;
    const f = (c * 9 / 5) + 32;
    resultFah.innerText = f.toFixed(2) + "°F"
}

clearBtn.addEventListener('click', function(){
    resultCel.textContent = `0°C`
})

clearBtnCel.addEventListener('click', function(){
    resultFah.textContent = `0°F`
})