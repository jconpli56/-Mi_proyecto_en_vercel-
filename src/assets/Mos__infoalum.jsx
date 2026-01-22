import { useState } from 'react'
import Usercomp from './Usercomp'


function Mos_infoalum(props) {
    const [ALumno, setalumno] = useState("alumno7")
    let [datosEncontrado, setdatosEncontrado] = useState(null)
    async function buscarAlumno() {
        let id_alum = document.getElementById("Alumid").value

        
        if (id_alum != null && id_alum != "" && !isNaN(id_alum)) {
            try {
                fetch("https://servidorclasedaw.onrender.com/" + ALumno + "/alumnos/" + id_alum)
                    .then(data => {

                        return data.json();

                    }).then((usuario) => {
                        setdatosEncontrado(usuario)
                    })
                    .catch(error => {
                         setdatosEncontrado(null)

                    });


            } catch (error) {
                console.error("No se encontro al alumno", error);
            }
        }




    }

   


    return (
        <>
        <div>
            <p>Introduzca el id del usuario</p>
            <input id="Alumid" type='Number'></input>
            <button onClick={buscarAlumno}>Buscar</button>
            {datosEncontrado &&
                <div id='respuesta'>
                    <Usercomp datos={datosEncontrado}></Usercomp>
                </div>
            }
            </div>

        </>
    )
}
export default Mos_infoalum
