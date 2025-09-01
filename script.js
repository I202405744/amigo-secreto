const form = document.getElementById("form-participante");
const inputNombre = document.getElementById("nombre");
const listaParticipantes = document.getElementById("lista-participantes");
const listaResultados = document.getElementById("lista-resultados");
const btnSorteo = document.getElementById("btn-sorteo");

let participantes = [];

// Agregar participante
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = inputNombre.value.trim();

  if (nombre === "") return;
  if (participantes.includes(nombre)) {
    alert("Este nombre ya fue agregado.");
    return;
  }

  participantes.push(nombre);
  actualizarLista();
  inputNombre.value = "";
});

// Actualizar lista de participantes
function actualizarLista() {
  listaParticipantes.innerHTML = "";
  participantes.forEach((nombre, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${nombre}</span>
      <button onclick="eliminarParticipante(${index})">❌</button>
    `;
    listaParticipantes.appendChild(li);
  });
}

// Eliminar participante
function eliminarParticipante(index) {
  participantes.splice(index, 1);
  actualizarLista();
}

// Realizar sorteo
btnSorteo.addEventListener("click", () => {
  if (participantes.length < 2) {
    alert("Se necesitan al menos 2 participantes.");
    return;
  }

  let disponibles = [...participantes];
  let resultados = [];

  participantes.forEach((nombre) => {
    // Evitar que alguien se asigne a sí mismo
    let posibles = disponibles.filter((p) => p !== nombre);
    if (posibles.length === 0) {
      alert("Error en el sorteo. Intenta nuevamente.");
      resultados = [];
      return;
    }
    let amigo = posibles[Math.floor(Math.random() * posibles.length)];
    resultados.push(`${nombre} → ${amigo}`);
    disponibles = disponibles.filter((p) => p !== amigo);
  });

  mostrarResultados(resultados);
});

// Mostrar resultados
function mostrarResultados(resultados) {
  listaResultados.innerHTML = "";
  resultados.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r;
    listaResultados.appendChild(li);
  });
}
