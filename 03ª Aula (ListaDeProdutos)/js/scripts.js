const produtos = [
    {
        nome: "Coca Cola",
        descricao:
            "O sabor clássico que atravessa gerações. Refrescante, marcante e perfeito para acompanhar qualquer momento do seu dia.",
        cor: "#f40009",
        logo: "./assets/images/cocaCola_logo.png",
        imagem: "./assets/images/coca_cola.png",
    },
    {
        nome: "Sprite",
        descricao:
            "Refrescância intensa com sabor de limão e lima. Uma bebida leve, gaseificada e perfeita para quem busca uma sensação gelada e revigorante.",
        cor: "#008b47",
        logo: "./assets/images/sprite_logo.svg",
        imagem: "./assets/images/sprite.png",
    },
    {
        nome: "Cotuba",
        descricao:
            "Refrigerante tradicional brasileiro com sabor único e marcante. Uma experiência diferente e nostálgica para quem aprecia sabores autênticos.",
        cor: "#ffd700",
        logo: "./assets/images/cotuba_logo.png",
        imagem: "./assets/images/cotuba.png",
    },
    {
        nome: "Fanta Laranja",
        descricao:
            "Explosão de sabor de laranja com muita refrescância. A escolha perfeita para quem gosta de bebidas doces, divertidas e cheias de energia.",
        cor: "#ff5f17",
        logo: "./assets/images/fantaLaranja_logo.png",
        imagem: "./assets/images/fantaLaranja.png",
    },
    
];

const container = document.getElementsByClassName("container__cards")[0];

produtos.forEach((produto) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    
        <div class="circle" style="--clr: ${produto.cor}">
          <img src="${produto.logo}" alt="" class="logo" />
        </div>

        <div class="content">
          <h2>${produto.nome}</h2>
          <p>${produto.descricao}</p>
          <a href="#">Explore More</a>
        </div>
        <img src="${produto.imagem}" alt="" class="product__img" />
      `;

      container.append(card);
});