/**
 * @type {{year:string,nation01:string,nation01?:string}}
 */
const arr = [
    {
        year: "1961",
        nation01: "orosz"
    },
    {
        year: "1962",
        nation01: "orosz",
        nation02: "amerikai"
    },
    {
        year: "1964",
        nation01: "orosz"
    },
    {
        year: "1968",
        nation01: "orosz",
        nation02: "amerikai"
    }
]

const table = document.createElement('table');
document.body.appendChild(table);

const thead = document.createElement('thead');
table.appendChild(thead);

const theHeadData = ["Évszám", "Űrben járó nemzetisége"];
for (let a of theHeadData){
    const th = document.createElement('th');
    th.innerText = a;
    thead.appendChild(th);
}

const tbody = document.createElement('tbody');
table.appendChild(tbody);

for (let dictionary of arr){
    const tr = document.createElement('tr');
    tbody.appendChild(tr);

    const td01 = document.createElement('td');
    td01.innerText = dictionary.year;
    tr.appendChild(td01);

    const td02 = document.createElement('td');
    td02.innerText = dictionary.nation01;
    
    if (arr.nation02 === undefined){
        td02.colSpan = 2;
        tr.appendChild(td02);
    }
    else {
        const td03 = document.createElement('td');
        td03.innerText = dictionary.nation02;
        tr.append(td03);
    }
}