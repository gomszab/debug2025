/**
 * @type {{Év:int, Nemzet:string, Nemzet2?:string}[]}
 */


const arr = [
    {
        Év: 1961,
        Nemzet: "orosz"
    },
    {
        Év: 1962,
        Nemzet: "orosz",
        Nemzet2: "amerika"
    },
    {
        Év: 1964,
        Nemzet: "orosz",
    },
    {
        Év: 1968,
        Nemzet: "orosz",
        Nemzet2: "amerika"
    }
]
    
const table = document.createElement("table");
document.body.appendChild(table);

const thead = document.createElement("thead");
table.appendChild(thead);

const tr1 = document.createElement("tr");
thead.appendChild(tr1);

const th1 = document.createElement("th");
th1.innerText = "Évszám";
tr1.appendChild(th1)

const th2 = document.createElement("th");
th2.innerText = "Űrben járó nemzetisége";
th2.colSpan = 2;
tr1.appendChild(th2)

const th3 = document.createElement("th");
tr1.appendChild(th3)

const tbody = document.createElement("tbody");
table.appendChild(tbody);

for(let element in arr){
    const trRow = document.createElement('tr')
    tbody.appendChild(trRow)

    const td1 = document.createElement('td')
    td1.innerText = element.Év
    trRow.appendChild(td1);

    const td2 = document.createElement('td')
    td2.innerText = element.Nemzet
    trRow.appendChild(td2);

    if(element.Nemzet2 !== undefined){
        const td3 = document.createElement('td')
        td3.innerText = element.Nemzet2
        trRow.appendChild(td3)
    }
    else{
        trRow.colSpan = 2
    }

}