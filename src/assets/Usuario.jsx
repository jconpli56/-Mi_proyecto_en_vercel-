import { useState } from 'react'
import './Usuario.css/'


function Usuario(props) {
  const {datos}=props;
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
        <p>Nombre: {datos.nombre}</p>
        <p>Rol: {datos.rol}</p>
        <p>Activo: {datos.Activo ? "✅ Activo" : "❌ Inactivo"}</p>
    </div>
    
    </>
  )
}

export default Usuario