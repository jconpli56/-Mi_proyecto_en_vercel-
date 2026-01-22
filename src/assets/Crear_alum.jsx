import { useState } from 'react'
import Usercomp from './Usercomp'
import './Crear_alum.css'

function Crear_alum(props) {
    let alumno_crear = {};

    const [ALumno, setalumno] = useState("alumno7")
    function comprobar_datosalum() {
        const alum_nombre = document.getElementById("alum_nombre");
        const alum_apellido1 = document.getElementById("alum_apellido1")
        const alum_apellido2 = document.getElementById("alum_apellido2")
        const alum_edad = document.getElementById("alum_edad")
        const alum_sexo = document.getElementById("alum_sexo")
        const alum_curso = document.getElementById("alum_curso")
        const resultado = document.getElementById("resultado")
        let datoscorrectos = true
        if (datoscorrectos) {
            crear_datosalum()

            resultado.innerText = "Alumno creado"
        } else {

            resultado.innerText = "Datos erroneos"


        }

    }

    function crear_datosalum() {
        const alum_nombre = document.getElementById("alum_nombre");
        const alum_apellido1 = document.getElementById("alum_apellido1")
        const alum_apellido2 = document.getElementById("alum_apellido2")
        const alum_edad = document.getElementById("alum_edad")
        const alum_sexo = document.getElementById("alum_sexo")
        const alum_curso = document.getElementById("alum_curso")
        const resultado = document.getElementById("resultado")
        console.log(alum_nombre.value)
        alumno_crear = {
            nombre: alum_nombre.value,
            apellido1: alum_apellido1.value,
            apellido2: alum_apellido2.value,
            edad: alum_edad.value,
            sexo: alum_sexo.options[alum_sexo.selectedIndex].value,
            curso: alum_curso.options[alum_curso.selectedIndex].value

        }
        try {
            fetch("https://servidorclasedaw.onrender.com/" + ALumno + "/alumnos/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json" 
                },
                body: JSON.stringify(alumno_crear)
            })



                .catch(error => {
                    setdatosEncontrado(null)

                });


        } catch (error) {
            console.error("No se encontro al alumno", error);
        }
    }


    return (
        <>
            <div id='Container'>
                <span>Nombre:</span>
                <input id='alum_nombre' type='text'></input>
                <span>Apellido1:</span>
                <input id='alum_apellido1' type='text'></input>
                <span>Apellido2:</span>
                <input id='alum_apellido2' type='text'></input>
                <span>Edad:</span>
                <input id='alum_edad' type='Number'></input>

                <span>Sexo:</span>
                <select id="alum_sexo" >
                    <option value="f">F</option>
                    <option value="m">M</option>
                </select>

                <span>Curso</span>
                <select id="alum_curso" name="curso">
                    <option value="1">1º Curso</option>
                    <option value="2">2º Curso</option>
                </select>


                <br></br>
                <button onClick={comprobar_datosalum}>Crear alumno</button>
                <p id='resultado'>

                </p>
            </div>

        </>
    )
}
export default Crear_alum
