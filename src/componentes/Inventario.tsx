import type { Medicamento } from "../types/Medicamento"

interface Props {
  dato: Medicamento
  onEditar: () => void
  onEliminar: () => void
}

function Inventario({ dato, onEditar, onEliminar }: Props) {
  const stockBajo = dato.stock < 5
  const valorItem = dato.precio * dato.stock

  return (
    <div className="col-md-4 col-lg-3">
      <div
        style={{
          background: "#fff",
          border: stockBajo ? "1px solid #fca5a5" : "1px solid #e5e5e5",
          borderRadius: "12px", overflow: "hidden",
          transition: "transform .15s, box-shadow .15s",
          height: "100%", display: "flex", flexDirection: "column"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-2px)"
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)"
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)"
          e.currentTarget.style.boxShadow = "none"
        }}
      >
        {/* Imagen */}
        <img
          src={dato.imagen || "https://placehold.co/300x160?text=—"}
          alt={dato.nombre}
          style={{ width: "100%", height: "150px", objectFit: "cover" }}
        />

        {/* Stock crítico */}
        {stockBajo && (
          <div style={{
            background: "#fef2f2", borderBottom: "1px solid #fecaca",
            padding: "5px 14px", fontSize: ".75rem",
            color: "#dc2626", fontWeight: 500
          }}>
            Stock crítico — {dato.stock} unidad{dato.stock !== 1 ? "es" : ""}
          </div>
        )}

        <div style={{ padding: "14px", flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>

          {/* Nombre y tipo */}
          <div className="d-flex justify-content-between align-items-start gap-2">
            <span style={{ fontWeight: 600, fontSize: ".9rem", color: "#111", lineHeight: 1.3 }}>
              {dato.nombre}
            </span>
            <span style={{
              fontSize: ".7rem", fontWeight: 500, color: "#555",
              background: "#f4f4f4", borderRadius: "5px",
              padding: "2px 8px", whiteSpace: "nowrap"
            }}>
              {dato.tipo}
            </span>
          </div>

          {/* Descripción */}
          <p style={{
            fontSize: ".8rem", color: "#999", margin: 0,
            lineHeight: 1.5, minHeight: "2.5em"
          }}>
            {dato.descripcion || "—"}
          </p>

          {/* Datos numéricos */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
            gap: "6px", marginTop: "auto"
          }}>
            {[
              { label: "Precio", value: `$${dato.precio.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`, color: "#111" },
              { label: "Stock", value: dato.stock, color: stockBajo ? "#dc2626" : "#111" },
              { label: "Valor", value: `$${valorItem.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`, color: "#111" },
            ].map(item => (
              <div key={item.label} style={{
                background: "#fafafa", border: "1px solid #f0f0f0",
                borderRadius: "7px", padding: "6px 4px", textAlign: "center"
              }}>
                <div style={{ fontSize: ".65rem", color: "#bbb", marginBottom: "2px" }}>{item.label}</div>
                <div style={{ fontSize: ".8rem", fontWeight: 600, color: item.color }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Botones */}
          <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
            <button
              onClick={onEditar}
              style={{
                flex: 1, padding: "7px", fontSize: ".8rem", fontWeight: 500,
                background: "#fff", color: "#111",
                border: "1px solid #e5e5e5", borderRadius: "7px", cursor: "pointer"
              }}
            >
              Editar
            </button>
            <button
              onClick={onEliminar}
              style={{
                flex: 1, padding: "7px", fontSize: ".8rem", fontWeight: 500,
                background: "#fff", color: "#dc2626",
                border: "1px solid #fecaca", borderRadius: "7px", cursor: "pointer"
              }}
            >
              Eliminar
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Inventario