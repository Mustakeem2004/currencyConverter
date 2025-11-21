const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll("#fromtocontainer select");
const fromCurr = document.querySelector("#fromid");
const btn = document.querySelector("#btn");
const toCurr = document.querySelector("#toid");
const msg = document.querySelector(".msg");
const first = document.querySelector("#fromid");
const second = document.querySelector("#toid");
const icon = document.querySelector(".fa-arrow-right-arrow-left");
for (let s of dropdowns) {  
    for (currcode in countryList) {
        let newoption = document.createElement("option");
        
        newoption.innerText =countryList[currcode] + " - " + currcode;
        newoption.value = currcode;
        if (s.name === "from" && currcode === "USD") {
            newoption.selected = "selected";

        }
        else if (s.name === "to" && currcode === "INR") {
            newoption.selected = "selected";
        }
        s.append(newoption);
    }
    s.addEventListener("change", (evt) => {
        updateFlag(evt.target);

    })
}
const updateFlag = (element) => {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    
    
    img.src = newSrc;

}
btn.addEventListener("click", async (evt) => {
    // evt.preventDefault();
    let amount = document.querySelector(".inputcontainer input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
    }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    // let rate= data[toCurr.value.toLowerCase()];
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

});
icon.addEventListener("click", async (evt) => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;
    updateFlag(fromCurr);
    updateFlag(toCurr);
    evt.preventDefault();
    let amount = document.querySelector(".inputcontainer input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
    }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    // let rate= data[toCurr.value.toLowerCase()];
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    

});





