
const elementos = document.querySelectorAll(".trocarImg");
const menu_telefone = document.querySelector("._menu_telefone");
const menu_ul = document.querySelector("._menu_ul");
const menu_telefone_close= document.querySelector("._menu_telefone_close");
const listasDeImagens = [
  ["./img/barber/barber3.jpg", "./img/barber/barber11.jpg","./img/barber/barber13.jpg"], // elemento 1
  ["./img/barber/barber5.jpg", "./img/barber/barber12.jpg"],              // elemento 2
  ["./img/barber/barber8.jpg", "./img/barber/barber10.jpg"],
  ["./img/barber/barber1.jpg", "./img/barber/barber7.jpg"],
  ["./img/barber/barber4.jpg", "./img/barber/barber8.jpg"],
  ["./img/barber/barber15.jpg", "./img/barber/barber14.jpg"]
];

trocarImagensSequencialPorLista(elementos, listasDeImagens, 500);
function trocarImagensSequencialPorLista(elementos, listasDeImagens, intervalo = 500) {
  let elementoAtual = 0;

  // Guarda o índice atual de imagem para cada elemento
  const indicesImagens = new Array(elementos.length).fill(0);

  function trocar() {
    // Lista de imagens do elemento atual
    const listaAtual = listasDeImagens[elementoAtual];

    // Índice da imagem atual desse elemento
    let indiceImagem = indicesImagens[elementoAtual];

    // Troca a imagem
    elementos[elementoAtual].src = listaAtual[indiceImagem];

    // Atualiza o índice da próxima imagem desse elemento
    indicesImagens[elementoAtual] =
      (indiceImagem + 1) % listaAtual.length;

    // Vai para o próximo elemento
    elementoAtual = (elementoAtual + 1) % elementos.length;

    setTimeout(trocar, intervalo);
  }

  trocar();
}




const AniCaixa = document.querySelectorAll('.AniCaixa');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});


const pagina4 = document.querySelectorAll('.pagina4');

const observer1 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('ativo');
      observer1.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

pagina4.forEach(el => observer1.observe(el));

AniCaixa.forEach(el => observer.observe(el));

menu_telefone.addEventListener("click", (e)=>{
   e.preventDefault();
   menu_ul.style.display='flex';
   menu_telefone_close.style.display="flex";
   menu_telefone.style.display='none';
});
 menu_telefone_close.addEventListener("click", (e)=>{
   e.preventDefault();
   menu_ul.style.display='none';
   menu_telefone_close.style.display="none";
   menu_telefone.style.display='flex';
});





const depoimentos = [
    {
        texto: "Excelente serviço! Recomendo a todos.",
        autor: "João Silva"
    },
    {
        texto: "Muito profissional e rápido.",
        autor: "Maria Souza"
    },
    {
        texto: "Fiquei muito satisfeito com o resultado!",
        autor: "Carlos Pereira"
    }
];

let index = 0;

function mostrarDepoimento() {
    document.getElementById("texto-depoimento").innerText = depoimentos[index].texto;
    document.getElementById("autor-depoimento").innerText = depoimentos[index].autor;
}

function proximo() {
    index = (index + 1) % depoimentos.length;
    mostrarDepoimento();
}

function anterior() {
    index = (index - 1 + depoimentos.length) % depoimentos.length;
    mostrarDepoimento();
}

// iniciar ao carregar
window.onload = mostrarDepoimento;

const elementos1 = document.querySelectorAll('.gh');

const observer12 = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animar');
    }
  });
}, {
  threshold: 0.3 // ativa quando 30% do elemento aparecer
});

elementos1.forEach((el) => observer12.observe(el));