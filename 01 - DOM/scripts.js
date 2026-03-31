// console.log("JavaScript separado!");

const btn = document.querySelector("#btn");
const form = document.getElementsByName("form")[0];
const nome = document.getElementById("nome");

//Eventos - são asacos que acontecem n apagina normalmente provocadas pelo user
// /addEventListener - é um metodo que nos utilizamos par
// 


//click - clique simples  a ' escutar' e reagir;
//dblclick - double clique
// mouseover - quando o mouse entra no elemento
//mouseout - qaundo o mouse saai no elemnto 

btn.addEventListener("click",(e) => {
    console.log(e.key);
    // console.log("O botão foi precionado")
});

//input - enqiuanot digita
//change - valor alterado e perdeu o foco
//
nome.addEventListener("change", (e) => {
    console.log(e.data);
    // .value - captura o valor digitado no input
    console.log(e.target.value);
})

form.addEventListener("submit", (e) =>{

});


console.log(btn);
console.log(form);
console.log(nome);

