import { useState } from "react"
import Formulario from "./componentes/Formulario"
import Inventario from "./componentes/Inventario"
import useDatos from "./hooks/useDatos"

function App() {
  const {
    datos,
    cargando,
    insertar,
    eliminar,
    actualizar,
    datoEditar,
    setDatoEditar
  } = useDatos()

  const [busqueda, setBusqueda] = useState("")
  const [filtroTipo, setFiltroTipo] = useState("todos")
  const [orden, setOrden] = useState("nombre")
  const [modalAbierto, setModalAbierto] = useState(false)

  const total = datos.reduce((acc, d) => acc + d.precio * d.stock, 0)
  const criticos = datos.filter(d => d.stock < 5)
  const tiposUnicos = ["todos", ...new Set(datos.map(d => d.tipo))]

  const datosFiltrados = datos
    .filter(d => {
      const coincideBusqueda = d.nombre.toLowerCase().includes(busqueda.toLowerCase())
      const coincideTipo = filtroTipo === "todos" || d.tipo === filtroTipo
      return coincideBusqueda && coincideTipo
    })
    .sort((a, b) => {
      if (orden === "nombre") return a.nombre.localeCompare(b.nombre)
      if (orden === "precio_asc") return a.precio - b.precio
      return b.precio - a.precio
    })

  const abrirModalNuevo = () => {
    setDatoEditar(null)
    setModalAbierto(true)
  }

  const abrirModalEditar = (d: any) => {
    setDatoEditar(d)
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setDatoEditar(null)
  }

  const handleEliminar = (id: number, nombre: string) => {
    if (window.confirm(`¿Eliminar "${nombre}"?`)) eliminar(id)
  }

  return (
    <div style={{ minHeight: "100vh", background: "#fafafa", fontFamily: "'Inter', sans-serif" }}>

      {/* NAVBAR */}
      <div style={{ borderBottom: "1px solid #e5e5e5", background: "#fff" }}>
        <div className="container-lg d-flex justify-content-between align-items-center py-3 px-4">
          <span style={{ fontWeight: 600, fontSize: "1rem", letterSpacing: "-.3px", color: "#111" }}>
            Farmacia
          </span>
          <div className="d-flex align-items-center gap-3">
            {criticos.length > 0 && (
              <span style={{
                fontSize: ".75rem", color: "#dc2626",
                background: "#fef2f2", border: "1px solid #fecaca",
                borderRadius: "6px", padding: "3px 10px", fontWeight: 500
              }}>
                {criticos.length} stock crítico
              </span>
            )}
            <button
              onClick={abrirModalNuevo}
              style={{
                background: "#111", color: "#fff", border: "none",
                borderRadius: "8px", padding: "7px 16px",
                fontSize: ".85rem", fontWeight: 500, cursor: "pointer"
              }}
            >
              + Agregar
            </button>
          </div>
        </div>
      </div>

      <div className="container-lg px-4 py-4">

        {/* ALERTA CRÍTICO */}
        {criticos.length > 0 && (
          <div style={{
            background: "#fef2f2", border: "1px solid #fecaca",
            borderRadius: "10px", padding: "12px 16px",
            marginBottom: "24px", fontSize: ".85rem", color: "#991b1b"
          }}>
            <span style={{ fontWeight: 600 }}>Stock crítico — </span>
            {criticos.map((d, i) => (
              <span key={d.id}>
                {d.nombre} ({d.stock} uds){i < criticos.length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        )}

        {/* STATS */}
        <div className="row g-3 mb-4">
          {[
            { label: "Valor del inventario", value: `$${total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}` },
            { label: "Medicamentos", value: datos.length },
            { label: "Stock crítico", value: criticos.length, rojo: criticos.length > 0 },
          ].map((s, i) => (
            <div className="col-md-4" key={i}>
              <div style={{
                background: "#fff", border: "1px solid #e5e5e5",
                borderRadius: "12px", padding: "20px 24px"
              }}>
                <div style={{ fontSize: ".78rem", color: "#888", marginBottom: "6px", fontWeight: 500 }}>
                  {s.label}
                </div>
                <div style={{
                  fontSize: "1.6rem", fontWeight: 600,
                  color: s.rojo ? "#dc2626" : "#111",
                  letterSpacing: "-.5px"
                }}>
                  {s.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FILTROS */}
        <div style={{
          background: "#fff", border: "1px solid #e5e5e5",
          borderRadius: "12px", padding: "16px 20px", marginBottom: "24px"
        }}>
          <div className="row g-3 align-items-end">

            <div className="col-md-4">
              <label style={{ fontSize: ".75rem", fontWeight: 500, color: "#888", display: "block", marginBottom: "6px" }}>
                Buscar
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Nombre..."
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)}
                style={{ fontSize: ".875rem", borderRadius: "8px", border: "1px solid #e5e5e5" }}
              />
            </div>

            <div className="col-md-5">
              <label style={{ fontSize: ".75rem", fontWeight: 500, color: "#888", display: "block", marginBottom: "6px" }}>
                Tipo
              </label>
              <div className="d-flex flex-wrap gap-2">
                {tiposUnicos.map(tipo => (
                  <button
                    key={tipo}
                    onClick={() => setFiltroTipo(tipo)}
                    style={{
                      padding: "4px 12px", fontSize: ".8rem", borderRadius: "6px",
                      cursor: "pointer", fontWeight: 500, transition: "all .15s",
                      background: filtroTipo === tipo ? "#111" : "#fff",
                      color: filtroTipo === tipo ? "#fff" : "#555",
                      border: filtroTipo === tipo ? "1px solid #111" : "1px solid #e5e5e5"
                    }}
                  >
                    {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-md-3">
              <label style={{ fontSize: ".75rem", fontWeight: 500, color: "#888", display: "block", marginBottom: "6px" }}>
                Ordenar
              </label>
              <select
                className="form-select"
                value={orden}
                onChange={e => setOrden(e.target.value)}
                style={{ fontSize: ".875rem", borderRadius: "8px", border: "1px solid #e5e5e5" }}
              >
                <option value="nombre">Nombre A → Z</option>
                <option value="precio_asc">Precio ↑</option>
                <option value="precio_desc">Precio ↓</option>
              </select>
            </div>

          </div>
        </div>

        {/* CABECERA INVENTARIO */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span style={{ fontWeight: 600, fontSize: ".95rem", color: "#111" }}>
            Inventario
          </span>
          <span style={{ fontSize: ".8rem", color: "#999" }}>
            {datosFiltrados.length} de {datos.length} productos
          </span>
        </div>

        {/* ESTADOS */}
        {cargando ? (
          <div className="text-center py-5" style={{ color: "#bbb" }}>
            <div className="spinner-border spinner-border-sm me-2" />
            Cargando...
          </div>
        ) : datosFiltrados.length === 0 ? (
          <div className="text-center py-5" style={{ color: "#bbb" }}>
            <div style={{ fontSize: "2rem", marginBottom: "8px" }}>—</div>
            <div style={{ fontSize: ".9rem" }}>
              {datos.length === 0 ? "Sin medicamentos aún." : "Ninguno coincide con los filtros."}
            </div>
          </div>
        ) : (
          <div className="row g-3">
            {datosFiltrados.map(d => (
              <Inventario
                key={d.id}
                dato={d}
                onEditar={() => abrirModalEditar(d)}
                onEliminar={() => handleEliminar(d.id!, d.nombre)}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {modalAbierto && (
        <>
          <div
            onClick={cerrarModal}
            style={{
              position: "fixed", inset: 0,
              background: "rgba(0,0,0,0.25)",
              zIndex: 1040, backdropFilter: "blur(2px)"
            }}
          />
          <div style={{
            position: "fixed",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 1050, width: "100%",
            maxWidth: "520px", maxHeight: "90vh",
            overflowY: "auto", padding: "0 1rem"
          }}>
            <div style={{
              background: "#fff", borderRadius: "16px",
              border: "1px solid #e5e5e5", overflow: "hidden"
            }}>
              <div style={{
                padding: "16px 24px",
                borderBottom: "1px solid #f0f0f0",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <span style={{ fontWeight: 600, fontSize: ".95rem", color: "#111" }}>
                  {datoEditar ? "Editar medicamento" : "Nuevo medicamento"}
                </span>
                <button
                  onClick={cerrarModal}
                  style={{
                    background: "none", border: "none",
                    fontSize: "1.1rem", cursor: "pointer",
                    color: "#999", lineHeight: 1
                  }}
                >
                  ✕
                </button>
              </div>

              <Formulario
                insertar={(data) => { insertar(data); cerrarModal() }}
                actualizar={(id, data) => { actualizar(id, data); cerrarModal() }}
                datoEditar={datoEditar}
                onCancelar={cerrarModal}
              />
            </div>
          </div>
        </>
      )}

    </div>
  )
}

export default App