import { useState, useEffect } from "react"
import { supabase } from "../utils/supabase"
import type { Medicamento } from "../types/Medicamento"

function useDatos() {
  const [datos, setDatos] = useState<Medicamento[]>([])
  const [datoEditar, setDatoEditar] = useState<Medicamento | null>(null)
  const [cargando, setCargando] = useState(true)

  const traer = async () => {
    setCargando(true)
    const { data, error } = await supabase
      .from("medicamentos")
      .select("*")
      .order("nombre", { ascending: true })

    if (error) {
      console.error("Error al traer datos:", error.message)
    } else if (data) {
      setDatos(data as Medicamento[])
    }
    setCargando(false)
  }

  const insertar = async (med: Medicamento) => {
    const { error } = await supabase.from("medicamentos").insert([med])
    if (error) console.error("Error al insertar:", error.message)
    else traer()
  }

  // ✅ Sin confirm aquí — eso es responsabilidad del componente
  const eliminar = async (id: number) => {
    const { error } = await supabase.from("medicamentos").delete().eq("id", id)
    if (error) console.error("Error al eliminar:", error.message)
    else traer()
  }

  const actualizar = async (id: number, med: Medicamento) => {
    const { error } = await supabase.from("medicamentos").update(med).eq("id", id)
    if (error) console.error("Error al actualizar:", error.message)
    else {
      setDatoEditar(null)
      traer()
    }
  }

  useEffect(() => {
    traer()
  }, [])

  return {
    datos,
    cargando,
    insertar,
    eliminar,
    actualizar,
    datoEditar,
    setDatoEditar
  }
}

export default useDatos