
const btnHexcolors = document.querySelector(".btn-Hexcolors");
const boxHexcolors = document.querySelectorAll(".box-Hexcolors");
const codeHexcolors = document.querySelectorAll(".code-hexColors");

const codeColors = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];

function randomcodeColors() {

    return Math.floor(Math.random() * codeColors.length);
}

function generateCodehexcolor() {

    let addCode = "#";

    for(let i = 0 ; i < 6 ; i++) {
        addCode += codeColors[randomcodeColors()];
    }
    return addCode;

}

function displayHexcolors() {
    boxHexcolors.forEach((box , index) => {
        const codeColors = generateCodehexcolor();
        box.style.backgroundColor = codeColors;
        codeHexcolors[index].textContent = codeColors;
    })
}

btnHexcolors.addEventListener("click", displayHexcolors);



