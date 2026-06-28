const lista = document.getElementById("lista");
const detalle = document.getElementById("detalle");
const servidor = document.getElementById("servidor");

let provincias = [];
let mapa;
let capaMarcadores;
let marcadores = {};

function iniciarMapa() {
  mapa = L.map("mapa").setView([-1.75, -78.7], 7);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "OpenStreetMap",
  }).addTo(mapa);

  capaMarcadores = L.layerGroup().addTo(mapa);
}

function mostrarProvincia(provincia) {
  detalle.innerHTML = `
    <h2>${provincia.nombre}</h2>
    <p><strong>Capital:</strong> ${provincia.capital}</p>
    <p><strong>Area:</strong> ${Number(provincia.area_km2).toLocaleString("es-EC")} km2</p>
    <p><strong>Poblacion estimada:</strong> ${Number(provincia.poblacion).toLocaleString("es-EC")} habitantes</p>
  `;

  Object.values(marcadores).forEach((marcador) => {
    marcador.getElement()?.classList.remove("activo");
  });

  const marcador = marcadores[provincia.id];
  marcador?.getElement()?.classList.add("activo");
  mapa.setView([provincia.latitud, provincia.longitud], provincia.nombre === "Galapagos" ? 7 : 8);
}

function dibujarMapa() {
  capaMarcadores.clearLayers();
  marcadores = {};
  lista.innerHTML = "";

  provincias.forEach((provincia) => {
    const icono = L.divIcon({
      className: "punto",
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });

    const marcador = L.marker([provincia.latitud, provincia.longitud], { icon: icono })
      .addTo(capaMarcadores)
      .bindTooltip(provincia.nombre);

    marcador.on("click", () => mostrarProvincia(provincia));
    marcadores[provincia.id] = marcador;

    const boton = document.createElement("button");
    boton.textContent = provincia.nombre;
    boton.addEventListener("click", () => mostrarProvincia(provincia));
    lista.appendChild(boton);
  });
}

async function cargarDatos() {
  const respuesta = await fetch("/api/provincias");
  const datos = await respuesta.json();
  servidor.textContent = datos.servidor || "API Flask";
  provincias = datos.provincias || [];
  dibujarMapa();

  if (provincias.length > 0) {
    mostrarProvincia(provincias[0]);
  }
}

iniciarMapa();
cargarDatos();
