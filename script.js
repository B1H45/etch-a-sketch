let grid = document.querySelector(".draw-grid");

let gridDivs = [];
for (let i = 0; i < 16*16; i ++) {
    let gridElem = document.createElement("div");
    gridElem.classList.add("grid-elem");
    gridElem.addEventListener("mouseenter", () => gridElem.classList.add("marked"));
    gridDivs.push(gridElem);
    grid.appendChild(gridElem);
}

let changeRez = (count) => {
    if (isNaN(count)) {
        return;
    }
    if (count > 100) {
        count = 100;
    }

    grid.replaceChildren();

    gridDivs = [];
    for (let i = 0; i < count*count; i ++) {
        let gridElem = document.createElement("div");
        gridElem.classList.add("grid-elem");
        gridElem.addEventListener("mouseenter", () => gridElem.classList.add("marked"));
        gridDivs.push(gridElem);
        grid.appendChild(gridElem);
    }

    for (let item of gridDivs) {
        item.style.flexBasis = `calc(100% / ${count})`;
        item.style.height = `calc(100% / ${count})`;
    }
}

let button = document.querySelector("button");

button.addEventListener("click", () => {
    changeRez(prompt("Choose a rez between 0 and 100"));
});