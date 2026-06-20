async function convert(){

let amount =
document.getElementById("amount").value;

let from =
document.getElementById("from").value;

let to =
document.getElementById("to").value;

if(amount===""){
alert("Enter Amount");
return;
}

let url =
`https://api.exchangerate-api.com/v4/latest/${from}`;

let response =
await fetch(url);

let data =
await response.json();

let rate =
data.rates[to];

let total =
(amount*rate).toFixed(2);

document.getElementById("result")
.innerHTML =
`${amount} ${from} = ${total} ${to}`;
}

function resetData(){

document.getElementById("amount").value="";
document.getElementById("result").innerHTML="";

}