import { useState } from 'react'
import './Usuario.css/'


function Usercomp(props) {
  const { datos } = props;


  return (
    <>
      <div>
        <p>Nombre: {datos.nombre}</p>
        <p>Apellidos: {datos.apellido1} {datos.apellido2}</p>
        <p>edad: {datos.edad}</p>
        <p>Sexo: {datos.sexo}</p>
        <p>curso: {datos.curso}</p>
      </div>

    </>
  )
}

export default Usercomp 