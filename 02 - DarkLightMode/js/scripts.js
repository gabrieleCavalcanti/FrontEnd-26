const btnToggle = document.querySelector(".mode_toggle");
const buttonTog = document.getElementsByClassName("mode_tog")[0];
const input = document.getElementById("nome");

console.log(btnToggle);

btnToggle.addEventListener("click", () => {
    btnToggle.classList.toggle("active");
    buttonTog.classList.toggle("active");
    document.body.classList.toggle("dark");
});

buttonTog.addEventListener("click", () => {
    btnToggle.classList.toggle("active");
    buttonTog.classList.toggle("active");
    document.body.classList.toggle("dark");
});

let nome;
let cpf;

let string = "Front-end é melhor que tudo!";
console.log(string.replace("Front-end", "Back-end"))

input.addEventListener("input", (e) => {
    console.log(e.target.value);

    // nome = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    // console.log("Nome: ", nome);

    cpf = e.target.value.replace(/\D/g, "");
    e.target.value = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
});