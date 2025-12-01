document.addEventListener('DOMContentLoaded', () => {
  const perguntas = [
    {
      titulo: "1) Qual é o planeta mais próximo do Sol?",
      img: "https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/sistema-solar-nasa.webp?w=1600&h=900",
      name: "q1",
      opcoes: [
        { texto: "Terra", valor: "errado" },
        { texto: "Mercúrio", valor: "certo" },
        { texto: "Marte", valor: "errado" }
      ]
    },
    {
      titulo: "2) Quem pintou a Mona Lisa?",
      img: "https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/dd02/live/695d7ac0-1129-11ef-b9d8-4f52aebe147d.jpg.webp",
      name: "q2",
      opcoes: [
        { texto: "Leonardo da Vinci", valor: "certo" },
        { texto: "Michelangelo", valor: "errado" },
        { texto: "Van Gogh", valor: "errado" }
      ]
    },
    {
      titulo: "3) Qual é o maior oceano do planeta?",
      img: "https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/nationalgeographic2748409.jpg?w=1900&h=1423",
      name: "q3",
      opcoes: [
        { texto: "Atlântico", valor: "errado" },
        { texto: "Pacífico", valor: "certo" },
        { texto: "Índico", valor: "errado" }
      ]
    },
    {
      titulo: "4) Qual é o formato do salgadinho Doritos?",
      img: "https://www.shutterstock.com/image-photo/los-angeles-california-united-states-600nw-2544644539.jpg",
      name: "q4",
      opcoes: [
        { texto: "Redondo", valor: "errado" },
        { texto: "Oval", valor: "errado" },
        { texto: "Triangular", valor: "certo" }
      ]
    },
    {
      titulo: "5) O sushi é um prato original de qual país?",
      img: "https://www.diadepeixe.com.br/extranet/thumbnail/crop/550x360/Receita/shutterstock_2105735288_1746448515362.jpg",
      name: "q5",
      opcoes: [
        { texto: "Tailândia", valor: "errado" },
        { texto: "China", valor: "errado" },
        { texto: "Japão", valor: "certo" }
      ]
    }
  ];

  const quiz = document.getElementById("quiz");

  if (quiz) {
    perguntas.forEach(pergunta => {
      const div = document.createElement("div");
      div.classList.add("question");

      div.innerHTML = `
        <h3>${pergunta.titulo}</h3>
        <img src="${pergunta.img}" alt="">
        ${pergunta.opcoes.map(op =>
          `<label><input type="radio" name="${pergunta.name}" value="${op.valor}"> ${op.texto}</label>`
        ).join("<br>")}
      `;

      quiz.appendChild(div);
    });
  }

  // Função que anexa handlers para clicar no label e para change nos inputs
  function attachLabelHandlers() {
    const perguntasDOM = document.querySelectorAll('.question');
    perguntasDOM.forEach(pergunta => {
      const labels = pergunta.querySelectorAll('label');
      labels.forEach(label => {
        label.addEventListener('click', (e) => {
          // Garantir que o input dentro do label fique marcado
          const input = label.querySelector('input[type="radio"], input[type="checkbox"]');
          if (input) input.checked = true;

          // Remover estado selecionado dos outros labels da mesma pergunta
          labels.forEach(l => l.classList.remove('selecionado'));
          label.classList.add('selecionado');
        });
      });

      // Também escutar mudanças nos inputs (ex: seleção via teclado)
      const inputs = pergunta.querySelectorAll('input[type="radio"], input[type="checkbox"]');
      inputs.forEach(input => {
        input.addEventListener('change', () => {
          labels.forEach(l => l.classList.remove('selecionado'));
          const parentLabel = input.closest('label');
          if (parentLabel) parentLabel.classList.add('selecionado');
        });
      });
    });
  }

  attachLabelHandlers();

  // Limpar seleção ao clicar no botão de reset
  const btnReset = document.getElementById('btnResetar');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      document.querySelectorAll('.question').forEach(pergunta => {
        pergunta.querySelectorAll('label').forEach(l => l.classList.remove('selecionado','acerto','erro'));
        pergunta.querySelectorAll('input').forEach(inp => inp.checked = false);
      });
    });
  }

});
