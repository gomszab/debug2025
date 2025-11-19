function createTabeCell(celltype,content,oselement){
    const belso = document.createElement(celltype)
    belso.innerText=content
    oselement.appendChild(belso)
    return belso
}


function renderTableRow(tablebody,writerRow){
        const trd = document.createElement('tr')
        tablebody.appendChild(trd)  
        //NEMZET
        tdN= createTabeCell("td",writerRow.nemzet,trd)

        tdN.addEventListener('click',function (e){
            const target=e.target
            const addMarked = target.classList.add('marked')
            const osbody =addMarked.parentElement.parentElement
            const Marked =osbody.querySelector('.marked')
            if(Marked != null){
                Marked.classList.remove('marked')
            }
        })

        //SZERZO
        createTabeCell("td",writerRow.szerzo,trd)
        //MŰ
        createTabeCell("td",writerRow.mu,trd)
        //? van-e
        if(writerRow.szerzo2 && writerRow.mu2 ){
            tdN.rowSpan=2

            const tr = document.createElement('tr')
            tablebody.appendChild(tr)

            //SZERZO 2
            createTabeCell("td",writerRow.szerzo2,tr)
            //MŰ 2
            createTabeCell("td",writerRow.mu2,tr)
        }
}


function renderTableBody(gyujtemeny){
    const tbodykepviselo = document.getElementById('teremtett')
    tbodykepviselo.innerHTML=''

    for(const k of gyujtemeny){

        renderTableRow(tbodykepviselo,k)
    }
}

/**
 * @param {HTMLTableElement} parentbody
 * @param {string[]} headerlist
 */
function generetHeader(parentbody,headerlist){

    const thead = document.createElement('thead')
    parentbody.appendChild(thead)

    const trHead = document.createElement("tr")
    thead.appendChild(trHead)

    for(const husi of headerlist){
        createTabeCell("th",husi,trHead)
    }
}

/**
 * @param {string} tbodyId
 * @param {string[]} fejleclist
 */
function generateTable(tbodyId,fejleclist){

    //table letrahozasa
    const table = document.createElement('table')
    document.body.appendChild(table)
    //thead
    generetHeader(table,fejleclist)

    const tbody = document.createElement('tbody')
    table.appendChild(tbody)
    tbody.id=tbodyId
}