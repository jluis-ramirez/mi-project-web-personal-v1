// Cambiar texto dinámicamente
function cambiarTexto() {
    document.getElementById("descripcion").innerText =
        "Ahora estoy aprendiendo JavaScript y creando webs dinámicas 🚀";
}

// Modo oscuro
function cambiarTema() {
    document.body.classList.toggle("dark-mode");
}

// Generar proyectos dinámicamente
const proyectos = [
    "Sistema de gestión",
    "Web de portafolio",
    "App de tareas"
];

const lista = document.getElementById("listaProyectos");

proyectos.forEach(proyecto => {
    const li = document.createElement("li");
    li.textContent = proyecto;
    lista.appendChild(li);
});