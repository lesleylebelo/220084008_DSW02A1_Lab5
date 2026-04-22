window.onload = function () {

    let blendBtn = document.getElementById("blendBtn");
    let applyBtn = document.getElementById("applyBtn");
    let boxSlider = document.getElementById("boxSlider");
    let letterSize = document.getElementById("letterSize");
    let fontSize = document.getElementById("fontSize");

    blendBtn.addEventListener("click", blendNow);
    applyBtn.addEventListener("click", applyStyle);

    letterSize.addEventListener("input", function () {
        fontSize.value = this.value;
    });

    fontSize.addEventListener("input", function () {
        letterSize.value = this.value;
    });

    // this code resizes the output box live as the slider moves
    boxSlider.addEventListener("input", function () {
        let output = document.getElementById("output");
        let size = this.value;
        output.style.width = size + "px";
        output.style.height = size + "px";
    });

};

function getFontSize() {
    let numInput = document.getElementById("fontSize").value;
    let sliderInput = document.getElementById("letterSize").value;
    return numInput ? numInput : sliderInput;
}

function blendNow() {
    let surname = document.getElementById("surname").value;
    let output = document.getElementById("output");
    let selectedFont = document.getElementById("font").value;
    let colorPicker = document.getElementById("colorPicker").value;
    let fontSize = getFontSize();

    // letter spacing to add extra gap between characters 
    let letterSpacing = parseInt(document.getElementById("letterSpacing").value) || 0;
    let step = 15 + letterSpacing;

    let position = "seq";
    if (document.getElementById("sequential").checked) {
        position = "seq";
    } else if (document.getElementById("random").checked) {
        position = "rand";
    } else if (document.getElementById("reverse").checked) {
        position = "rev";
    }

    output.innerHTML = "";

    if (surname.length === 0) {
        return;
    }

    // build array of characters, reverse if needed
    let chars = surname.split("");
    if (position === "rev") {
        chars = chars.reverse();
    }

    for (let i = 0; i < chars.length; i++) {
        let letterSpan = document.createElement("span");
        letterSpan.className = "letter";
        letterSpan.textContent = chars[i];

        // styling
        letterSpan.style.fontFamily = selectedFont;
        letterSpan.style.fontSize = fontSize + "px";
        letterSpan.style.color = colorPicker;

        // determine position
        let xPos, yPos;
        if (position === "rand") {
            xPos = Math.floor(Math.random() * 301);
            yPos = Math.floor(Math.random() * 101);
        } else {
            xPos = 15 + i * step;
            yPos = 15 + i * step;
        }

        letterSpan.style.left = xPos + "px";
        letterSpan.style.top = yPos + "px";

        output.appendChild(letterSpan);
    }
}

function applyStyle() {
    let output = document.getElementById("output");
    let selectedColor = document.getElementById("colorSelect").value;
    let fontSize = getFontSize();

    // apply color and font size to all letters currently in output
    let letters = output.getElementsByClassName("letter");
    for (let i = 0; i < letters.length; i++) {
        letters[i].style.color = selectedColor;
        letters[i].style.fontSize = fontSize + "px";
    }

    // update the color picker to reflect the selected dropdown color
    let colorMap = {
        black: "#000000",
        red: "#ff0000",
        blue: "#0000ff",
        green: "#008000"
    };
    document.getElementById("colorPicker").value = colorMap[selectedColor] || "#000000";
}