// Horários disponíveis por dia
const horarios = [
  "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00"
];

// Função para carregar horários livres
function carregarHorarios(dataSelecionada) {
  const selectHora = document.getElementById("hora");
  if (!selectHora) return;

  selectHora.innerHTML = ""; // limpa

  const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
  const ocupados = agendamentos
    .filter(a => a.data === dataSelecionada)
    .map(a => a.hora);

  horarios.forEach(hora => {
    const option = document.createElement("option");
    option.value = hora;
    option.textContent = hora;

    if (ocupados.includes(hora)) {
      option.disabled = true;
      option.textContent += " (ocupado)";
    }

    selectHora.appendChild(option);
  });
}

// Página Cliente
const form = document.getElementById("formAgendamento");
if (form) {
  const inputData = document.getElementById("data");
  inputData.addEventListener("change", () => {
    carregarHorarios(inputData.value);
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const servico = document.getElementById("servico").value;
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;

    let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

    // Bloqueio se já existe agendamento no mesmo dia/hora
    const existe = agendamentos.some(a => a.data === data && a.hora === hora);
    if (existe) {
      document.getElementById("mensagem").textContent = "Este horário já está ocupado.";
      return;
    }

    agendamentos.push({ nome, telefone, servico, data, hora });
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

    document.getElementById("mensagem").textContent = "Agendamento realizado com sucesso!";
    form.reset();
  });
}

// Página Admin
const tabela = document.getElementById("tabelaAgendamentos");

function carregarAgendamentos() {
  tabela.innerHTML = ""; // limpa a tabela antes de renderizar
  const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

  agendamentos.forEach((a, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${a.nome}</td>
      <td>${a.telefone}</td>
      <td>${a.servico}</td>
      <td>${a.data}</td>
      <td>${a.hora}</td>
      <td><button class="excluir" data-index="${index}">❌</button></td>
    `;
    tabela.appendChild(row);
  });

  // adicionar evento nos botões
  document.querySelectorAll(".excluir").forEach(btn => {
    btn.addEventListener("click", excluirAgendamento);
  });
}

function excluirAgendamento(e) {
  const index = e.target.getAttribute("data-index");
  let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
  agendamentos.splice(index, 1); // remove o agendamento pelo índice
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
  carregarAgendamentos(); // recarrega tabela
}

// primeira renderização
if (tabela) {
  carregarAgendamentos();
}
