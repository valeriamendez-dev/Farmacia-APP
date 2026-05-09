import { useState, useEffect } from "react"
import type { Medicamento } from "../types/Medicamento"

interface Props {
  insertar: (data: Medicamento) => void
  actualizar: (id: number, data: Medicamento) => void
  datoEditar: Medicamento | null
  onCancelar : ()=> void
}

function Formulario({ insertar, actualizar, datoEditar, onCancelar }: Props) {

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    tipo: "",
    imagen: ""
  })

  useEffect(() => {
  if (datoEditar) {
    setForm({
      nombre: datoEditar.nombre,
      descripcion: datoEditar.descripcion || "",
      precio: String(datoEditar.precio),
      stock: String(datoEditar.stock),
      tipo: datoEditar.tipo,
      imagen: datoEditar.imagen || ""
    })
  }
}, [datoEditar])

  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dataFinal: Medicamento = {
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock)
    }

    if (datoEditar) {
      actualizar(datoEditar.id!, dataFinal)
    } else {
      insertar(dataFinal)
    }
    setForm({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    tipo: "",
    imagen: ""
})
  }

  return (
 

  <div className="card shadow-sm mb-4">

    <div className="card-body">

      <h4 className="mb-4">
        {datoEditar ? "Editar medicamento" : "Agregar medicamento"}
      </h4>

      <form onSubmit={manejarSubmit}>

        <div className="row">

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Nombre
            </label>

            <input
              className="form-control"
              placeholder=""
              value={form.nombre}
              onChange={(e) =>
                setForm({
                  ...form,
                  nombre: e.target.value
                })
              }
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Tipo
            </label>

            <input
              className="form-control"
              placeholder=""
              value={form.tipo}
              onChange={(e) =>
                setForm({
                  ...form,
                  tipo: e.target.value
                })
              }
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Precio
            </label>

            <input
              type="number"
              className="form-control"
              placeholder=""
              value={form.precio}
              onChange={(e) =>
                setForm({
                  ...form,
                  precio: e.target.value
                })
              }
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Stock
            </label>

            <input
              type="number"
              className="form-control"
              placeholder=""
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value
                })
              }
            />
          </div>
          <div className="col-12 mb-3">

  <label className="form-label">
    Imagen
  </label>

  <input
    className="form-control"
    placeholder="Pega URL de imagen"
    value={form.imagen}
    onChange={(e) =>
      setForm({
        ...form,
        imagen: e.target.value
      })
    }
  />

</div>
          <div className="col-12 mb-3">

            <label className="form-label">
              Descripción
            </label>

            <textarea
              className="form-control"
              rows={3}
              placeholder=""
              value={form.descripcion}
              onChange={(e) =>
                setForm({
                  ...form,
                  descripcion: e.target.value
                })
              }
            />

          </div>

        </div>

        <button type = "submit"className="btn btn-primary">
          {datoEditar ? "Actualizar" : "Guardar"} 
        </button>

        <button type = "button" onClick={onCancelar} className="btn btn-secondary">
          Cancelar
        </button>

      </form>

    </div>

  </div>
)
}

export default Formulario