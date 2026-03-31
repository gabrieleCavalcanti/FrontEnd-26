const form = document.getElementsByTagName("form")[0];
const nome = document.getElementById("nome");
const senha = document.getElementById("senha");

nome.addEventListener("input", () => {
    nome.value = nome.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
    console.log(nome.value);
});

senha.addEventListener("input", () => {
    if (senha.value.length < 10) {
        console.log("A senha precisa ter no minimo 10 caracteres");
    }
    if (!/[A-Z]/.test(senha.value)) {
        console.log("Precisa ter um letra maiuscula")
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!checkNome()) {
        console.log("Nome invalido, precisa ter mais de 5 caracteres");
        console.log("Formulario NÃO ENVIADO");
        return;
    }

    console.log("FORMULARIO ENVIADO!!");
});

const checkNome = () => {
    return nome.value.length <= 5;
};


// CRIAR E EXCLUIR ELEMENTOS COM JS

const div = document.createElement("div");
div.style.backgroundColor = "blue";
div.style.height = "100vh";


// append ou appendChild adiciona como ultimo filho
// prepend adiciona como primeiro filho

document.body.prepend(div);
document.body.append(div);

const inputEmail = document.createElement("input");
inputEmail.setAttribute("type", "email");
inputEmail.setAttribute("id", "email");
inputEmail.setAttribute("name", "email");
inputEmail.setAttribute("placeholder", "Digite seu email");

// add antes ou depois de um elemneto existemte
nome.after(inputEmail);
senha.before(inputEmail);

//removendo um elemnte
div.remove();
