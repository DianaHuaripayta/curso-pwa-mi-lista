const form = document.querySelector("#form");
const entrada = document.querySelector("#entrada");
const lista = document.querySelector("#lista");

// 1. Leer lo guardado (o empezar con una lista vacía)
const cosas = JSON.parse(localStorage.getItem("cosas")) || [];

function guardar() {
  localStorage.setItem("cosas", JSON.stringify(cosas));
}

function mostrar() {
  lista.innerHTML = "";
  cosas.forEach((cosa, i) => {
    const li = document.createElement("li");
    li.textContent = cosa;
    li.addEventListener("click", () => {   // tocar = borrar
      cosas.splice(i, 1);
      guardar();
      mostrar();
    });
    lista.append(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;
  cosas.push(texto);
  entrada.value = "";
  guardar();
  mostrar();
});

mostrar();

// 2. Registrar el service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
