// Student Number: 220084008

const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

const cars = [
    { name: "Beetle", type: "Hatchback", make: "VW", img: ["Car Photos/VW.jpg"] },
    { name: "3 Series", type: "Sedan", make: "BMW", img: ["Car Photos/BMW.jpg"] },
    { name: "C-Class", type: "Sedan", make: "Benz", img: ["Car Photos/BENZ.jpg"] },
    { name: "A4", type: "Sedan", make: "Audi", img: ["Car Photos/AUDI.jpg"] },
    { name: "Mustang", type: "Coupe", make: "Ford", img: ["Car Photos/FORD.jpg"] },
    { name: "Corolla", type: "Sedan", make: "Toyota", img: ["Car Photos/TOYOTA.jpg"] },

    // additional cars from me as a student
    { name: "Golf", type: "Hatchback", make: "VW", img: ["Car Photos/VW.jpg"] },
    { name: "Supra", type: "Sports Car", make: "Toyota", img: ["Car Photos/TOYOTA.jpg"] }
];

let currentCar = null;

function getRandomCar() {
    const index = Math.floor(Math.random() * cars.length);
    return cars[index];
}

function displayCar(car) {
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("car-type").textContent = car.type;

    const imgEl = document.getElementById("car-img");
    if (car.img.length === 1) {
        imgEl.src = car.img[0];
    } else {
        imgEl.src = car.img[Math.floor(Math.random() * car.img.length)];
    }
    imgEl.classList.remove("hidden");
}

function populateMakeList() {
    const select = document.getElementById("make-list");
    makes.forEach((make, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = make;
        select.appendChild(option);
    });
}

function handleGuess() {
    const guessBtn = document.getElementById("guess-btn");
    guessBtn.classList.add("disabled");
    guessBtn.disabled = true;

    const select = document.getElementById("make-list");
    const selectedMake = makes[select.value];

    const totalEl = document.getElementById("total");
    const correctEl = document.getElementById("correct");

    totalEl.textContent = parseInt(totalEl.textContent) + 1;

    if (selectedMake === currentCar.make) {
        correctEl.textContent = parseInt(correctEl.textContent) + 1;
    }

    currentCar = getRandomCar();
    displayCar(currentCar);

    guessBtn.classList.remove("disabled");
    guessBtn.disabled = false;
}

window.onload = function () {
    populateMakeList();

    currentCar = getRandomCar();
    displayCar(currentCar);

    const guessBtn = document.getElementById("guess-btn");
    guessBtn.classList.remove("disabled");
    guessBtn.disabled = false;
    guessBtn.addEventListener("click", handleGuess);
};