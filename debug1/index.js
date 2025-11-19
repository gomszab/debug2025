/**
 * @type {{csoport?:string, cim:string, evszam:number}[]}
 */
const array = [
    {
        csoport: "Az avantgárd vonzásában",
        cim: "Pogány köszöntő",
        evszam: 1930
    },
    {
        cim: "Újmódi pásztorok éneke",
        evszam: 1931
    },
    {
        csoport: "Költészetének leegyszerűsödése",
        cim: "Újhold",
        evszam: 1935
    },
    {
        csoport: "Költészetének klasszicizálódása",
        cim: "Járkálj csak, halálraitélt",
        evszam: 1936
    },
    {
        cim: "Meredek út",
        evszam: 1938
    }
]

const table = document.createElement("table");
document.body.appendChild(table);

const thead = document.createElement("thead");
table.appendChild(thead);

const trHead = document.createElement("tr");
thead.appendChild(trHead);

const ths = ["Verscsoport", "Verscím", "Évszám"];
for(const t of ths) {
    const th = document.createElement("th");
    th.innerText = t;
    trHead.appendChild(th);
}

const tbody = document.createElement("tbody");
table.appendChild(tbody);

for(let i = 0; i < array.length; i++) {
    const trBody = document.createElement("tr");
    tbody.appendChild(trBody);

    if(array[i].csoport && !array[i+1].csoport) {
        const td1 = document.createElement("td");
        td1.rowSpan = 2;
        td1.innerText = array[i].csoport;
        trBody.appendChild(td1);
    } else {
        const td1 = document.createElement("td");
        td1.innerText = array[i].csoport;
        trBody.appendChild(td1);
    }

    const td2 = document.createElement("td");
    td2.innerText = array[i].cim
    trBody.appendChild(td2);
    
    const td3 = document.createElement("td");
    td3.innerText = array[i].evszam
    trBody.appendChild(td3);
}
