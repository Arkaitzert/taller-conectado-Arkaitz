// Carga los datos del CSV y crea una tarjeta para cada máquina.
document.addEventListener("DOMContentLoaded", cargarMaquinas);

// Años y tarifas que se muestran en las tarjetas sin modificar el CSV original.
const actualizacionesMaquinas = {
  "TC-01": { anio_adquisicion: "2022", coste_hora_eur: "58" },
  "TC-02": { anio_adquisicion: "2023", coste_hora_eur: "68" },
  "TC-03": { anio_adquisicion: "2025", coste_hora_eur: "75" },
  "CM-01": { anio_adquisicion: "2022", coste_hora_eur: "62" },
  "CM-02": { anio_adquisicion: "2024", coste_hora_eur: "68" },
  "CM-03": { anio_adquisicion: "2026", coste_hora_eur: "85" },
  "RE-01": { anio_adquisicion: "2023", coste_hora_eur: "72" },
  "FC-01": { anio_adquisicion: "2021", coste_hora_eur: "38" }
};

async function cargarMaquinas() {
  const estado = document.getElementById("estado-maquinas");
  const lista = document.getElementById("lista-maquinas");

  try {
    // La ruta relativa funciona también cuando la web está en GitHub Pages.
    const respuesta = await fetch("datos/maquinas.csv");

    if (!respuesta.ok) {
      throw new Error("No se pudo descargar el archivo de máquinas.");
    }

    const contenido = await respuesta.text();
    const resultado = Papa.parse(contenido, {
      header: true,
      skipEmptyLines: true
    });

    if (resultado.errors.length > 0) {
      throw new Error("El archivo de máquinas tiene un formato que no se puede leer.");
    }

    const columnas = resultado.meta.fields || [];
    const maquinas = resultado.data;

    if (maquinas.length === 0) {
      estado.textContent = "No hay máquinas para mostrar.";
      return;
    }

    maquinas.forEach((maquina) => {
      const actualizacion = actualizacionesMaquinas[maquina.codigo];
      if (actualizacion) {
        maquina.anio_adquisicion = actualizacion.anio_adquisicion;
        maquina.coste_hora_eur = actualizacion.coste_hora_eur;
      }

      const tarjeta = document.createElement("article");
      tarjeta.className = "rounded-lg border border-slate-200 border-t-4 border-t-amber-400 bg-white p-5 shadow-sm";

      const titulo = document.createElement("h3");
      titulo.className = "text-xl font-bold text-slate-900";
      titulo.textContent = maquina.codigo || maquina.nombre || "Máquina";
      tarjeta.appendChild(titulo);

      const datos = document.createElement("dl");
      datos.className = "mt-4 space-y-3";

      columnas.forEach((columna) => {
        const fila = document.createElement("div");
        fila.className = "border-t border-slate-100 pt-2";

        const etiqueta = document.createElement("dt");
        etiqueta.className = "text-sm font-semibold text-slate-600";
        etiqueta.textContent = nombresColumnas[columna] || columna;

        const valor = document.createElement("dd");
        valor.className = "mt-1 text-base text-slate-900";
        valor.textContent = maquina[columna] || "—";

        fila.append(etiqueta, valor);
        datos.appendChild(fila);
      });

      tarjeta.appendChild(datos);
      lista.appendChild(tarjeta);
    });

    estado.textContent = `Se muestran ${maquinas.length} máquinas.`;
  } catch (error) {
    estado.textContent = "No se pudieron cargar las máquinas. Comprueba el archivo de datos y vuelve a intentarlo.";
    console.error("Error al cargar las máquinas:", error);
  }
}

// Traduce los nombres técnicos de las columnas a etiquetas más fáciles de leer.
const nombresColumnas = {
  id: "N.º",
  codigo: "Código",
  nombre: "Nombre",
  tipo: "Tipo",
  anio_adquisicion: "Año de adquisición",
  coste_hora_eur: "Coste por hora (€)",
  turnos: "Turnos",
  seccion: "Sección"
};
