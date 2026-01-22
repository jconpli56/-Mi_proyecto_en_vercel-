import { createElement, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Usuario from './assets/Usuario'
import Usercomp from './assets/Usercomp'
import Mos_infoalum from './assets/Mos__infoalum'
import Crear_alum from './assets/Crear_alum'
function App() {
  const [usuarios, setUsuario] = useState([{
    id: 1,
    nombre: "Jose",
    rol: "Administrador",
    Activo: false
  }, {
    id: 2,
    nombre: "María",
    rol: "Editor",
    Activo: true
  }, {
    id: 3,
    nombre: "Lucas",
    rol: "Usuario",
    Activo: true
  },
  {
    id: 4,
    nombre: "Ana",
    rol: "Editor",
    Activo: false
  },
  {
    id: 5,
    nombre: "Roberto",
    rol: "Usuario",
    Activo: true
  }
  ]);
  // {usuarios.map((usu) => (<Usuario key={usu.id} datos={usu} />))}
  
  


  return (
    <>
    <div id='cont'>
       <Mos_infoalum></Mos_infoalum>
       <Crear_alum></Crear_alum>
    </div>
   
    </>
  )
}

export default App
