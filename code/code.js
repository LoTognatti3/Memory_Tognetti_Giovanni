let iD = [
    "Image/Image1.jpg",
    "Image/Image2.jpg",
    "Image/Image3.jpg",
    "Image/Image4.jpg",
    "Image/Image5.jpg",
    "Image/Image6.jpg",
    "Image/Image7.jpg",
    "Image/Image8.jpg",
    "Image/Image9.jpg",
    "Image/Image10.jpg",
    "Image/Image11.jpg",
    "Image/Image12.jpg",
    "Image/Image13.jpg",
    "Image/Image14.jpg",
    "Image/Image15.jpg",
    "Image/Image16.jpg",
    "Image/Image17.jpg",
    "Image/Image18.jpg"
];
let g = [];
let s = [];
let c=0;
let pp;
let o="";
function memory() {
    let d = document.getElementById("difficoltà").value;
    let f = crea(d);
    document.getElementById("tabella").innerHTML = tabella;
}
function crea(d) {
    o="";
    let t = "";
    let ind = d=="easy" ? 2
        : d=="medium" ? 4
        : d=="hard" ? 6
        : 0;
    if(ind==0) {
        return "Selezionare la difficoltà del gioco";
    } else {
        preparaImmagini(ind);
        t += "<table>";
        t += "<caption>Che il gioco abbia inizio:</caption>";
        t += "<tbody>";
        for(let i=0; i<ind; i++) {
            t += "<tr>";
            for(let j=0; j<ind; j++) {
                t += `<td><button id="btn-${i}-${j}" onclick="cliccato(${i},${j})"><img src="Image/memory_back.png" alt="back"></button></td>`;
            }
            t += "</tr>";
        }
        t += "<tr>";
        t += `<td colspan="${ind}"><button id="reset" onclick="rigira()">Resetta le carte girate</button></td>`;
        t += "</tr>";
        t += "</tbody></table>";
        return t;
    }
}
function cliccato(i, j) {
    let b = `<img src="${g[i][j]}" alt="front">`;
    document.getElementById(`btn-${i}-${j}`).innerHTML = b;
    s.push({i, j});
    if (s.length == 2) {
        let [prima, seconda] = s;
        if (g[prima.i][prima.j] == g[seconda.i][seconda.j]) {
            c++;
            pp = true;
            document.getElementById(`btn-${prima.i}-${prima.j}`).disabled = true;
            document.getElementById(`btn-${seconda.i}-${seconda.j}`).disabled = true;
            o="Complimenti hai trovato: "+ c +" coppie";
            document.getElementById("output").innerHTML = o;
        } else {
            pp = false;
            setTimeout(() => {
                document.getElementById(`btn-${prima.i}-${prima.j}`).innerHTML = `<img src="Image/memory_back.png" alt="back">`;
                document.getElementById(`btn-${seconda.i}-${seconda.j}`).innerHTML = `<img src="Image/memory_back.png" alt="back">`;
            }, 1000);
        }
        s = [];
    }
}
function rigira() {
    let bs = document.querySelector("#tabella button:not(#reset)");
    bs.forEach(btn => {
        if (!btn.disabled) {
            btn.innerHTML = `<img src="Image/memory_back.png" alt="back">`;
        }
    });
    s = [];
}
function preparaImmagini(ind) {
    let ba = iD.slice(0, (ind*ind)/2);
    let imm = [...ba, ...ba];
    imm.sort(() => Math.random() - 0.5);
    g = [];
    let x = 0;
    for(let i=0; i<ind; i++) {
        g[i] = [];
        for(let j=0; j<ind; j++) {
            g[i][j] = imm[x++];
        }
    }
}