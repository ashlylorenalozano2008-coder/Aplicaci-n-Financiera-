const descripcion = document.getElementById("descripcion");
const monto = document.getElementById("monto");
const tipo = document.getElementById("tipo");
const agregarBtn = document.getElementById("agregar");
const ingresosEl = document.getElementById("ingresos");
const gastosEl = document.getElementById("gastos");
const balanceEl = document.getElementById("balance");
const historial = document.getElementById("historial");
const frase = document.getElementById("frase");
const fraseFooter = document.getElementById("frase-footer");

let ingresos = 0;
let gastos = 0;

const frasesResumen = [
  "Sigue cuidando tu dinero ✨",
  "Cada peso cuenta 💰",
  "Pequeños ahorros hacen grandes logros ⭐",
  "El balance refleja tu esfuerzo 💪",
  "Organiza hoy, disfruta mañana 🌸"
];

const frasesFooter = [
  "Controla tus gastos y controlarás tus sueños ❤️",
  "Ahorra un poco cada día 🌟",
  "Save today, shine tomorrow ✨",
  "El futuro comienza con tus decisiones de hoy 🌷",
  "Cuida tus finanzas y ellas cuidarán de ti 💕"
];

// Mostrar frases aleatorias
frase.textContent = frasesResumen[Math.floor(Math.random() * frasesResumen.length)];
fraseFooter.textContent = frasesFooter[Math.floor(Math.random() * frasesFooter.length)];

// Formatear número en pesos colombianos
function formatearCOP(valor) {
  return valor.toLocaleString("es-CO");
}

// Escuchar cambios en el input para formatear
monto.addEventListener("input", (e) => {
  let valor = e.target.value.replace(/\D/g, ""); 
  e.target.value = valor ? parseInt(valor).toLocaleString("es-CO") : "";
});

agregarBtn.addEventListener("click", () => {
  let desc = descripcion.value.trim();
  let valor = monto.value.replace(/\./g, "").replace(/,/g, ""); 
  let tipoMovimiento = tipo.value;

  if (desc === "" || valor === "") {
    alert("Por favor completa todos los campos");
    return;
  }

  valor = parseInt(valor);

  let li = document.createElement("li");
  if (tipoMovimiento === "ingreso") {
    ingresos += valor;
    li.textContent = `${desc}: +$${formatearCOP(valor)}`;
    li.classList.add("ingreso");
  } else {
    gastos += valor;
    li.textContent = `${desc}: -$${formatearCOP(valor)}`;
    li.classList.add("gasto");
  }

  historial.appendChild(li);

  ingresosEl.textContent = `$${formatearCOP(ingresos)}`;
  gastosEl.textContent = `$${formatearCOP(gastos)}`;
  balanceEl.textContent = `$${formatearCOP(ingresos - gastos)}`;

  descripcion.value = "";
  monto.value = "";
});
