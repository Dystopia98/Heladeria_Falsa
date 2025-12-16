import Gustos from './Gustos.json';
import {React, useState} from'react';
const Ordenar = () => {
    let l = "texto";
    const[checked,setChecked] = useState([]);
    const max = 3;
    const checkChange = (id) =>{
        const isSelected = checked.includes(id);
        if (isSelected){
            setChecked(checked.filter((item) => item !== id));
        }else{
            if(checked.length < max){
                setChecked([...checked, id]);
            }
        }
        label(checked.length);
    }
    const seleccionados = Gustos.filter((item)=>checked.includes(item.id));
    const label = (t) =>{
        if(max-t === 3){
            l = "Seleccionar 3 gustos."
        }else if(max-t=== 2){
            l = "Seleccione 2 gustos mas."
        }else if(max-t === 1){
            l = "Seleccione 1 gusto mas.";
        }else{
            l ='3 gustos ya seleccionados.'
        }
        return l;
    }
    
    return(
    <div id="container-O">
        <div id="container-O-tabla">
           <label id="container-O-label-1">{label(checked.length)}</label>
           <div id="tablaC-0">
               <table id="c-O-tabla">
                   <thead>
                       <tr>
                           <th></th>
                           <th>Nombre</th>
                           <th>Descripcion</th>
                     </tr>
                   </thead>
                   <tbody>
                       {Gustos.map((item) => (
                           <tr key={item.id}>
                               <td className="ipt"><input  type="checkbox" 
                                                           checked={checked.includes(item.id)} 
                                                           onChange={() => checkChange(item.id)}
                                                           disabled={
                                                               checked.length >= max && !checked.includes(item.id)
                                                           } /></td>
                               <td className='nombreGusto'>{item.gusto}</td>
                               <td>{item.descripcion}{item.gusto}</td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
           <a href="/Inicio"><button>Volver Inicio</button></a>
        </div>
        <div id="container-O-E">
           <label style={{whiteSpace: "pre-line"}}>
            Gustos elegidos :<br/>{
               seleccionados.map(item => 
               `${"- "+item.gusto} `).join('\n')}
               </label>
        </div>
    </div>
    );
}
export default Ordenar;
