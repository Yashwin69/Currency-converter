let BaseURL = "https://api.frankfurter.app/latest?";


const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");

for(let select of dropdowns) {
    for(currcode in countryList) {
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if(select.name === "from" && currcode === "USD") {
            newoption.selected = "selected";
        }
        if(select.name === "to" && currcode === "INR") {
            newoption.selected = "selected";
        }
        select.append(newoption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
}

const updateFlag = (element) => {
    let currcode = element.value;
    let countryCode = countryList[currcode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if(amtval === "" || amtval < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    
    const URL = `${BaseURL}amount=${amtval}&from=${fromcurr.value.toLowerCase()}&to=${tocurr.value.toLowerCase()}&value=100`;
    let response = await fetch(URL);
    let data = await response.json();
    let msg = document.querySelector(".msg");
    console.log(data)
    msg.innerText = `${data.rates[tocurr.value]} ${tocurr.value.toLowerCase()}`;

});

