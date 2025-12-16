import './App.css';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Inicio from './Inicio';
import Ordenar from './Orden';
import MiPedido from './MiPedido';
import SobreNosotros from './SobreNosotros';
import ATEC from './aTenerEnCuenta';
function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/Inicio" element={<Inicio/>} />
          <Route path="/Orden" element={<Ordenar />} />
          <Route path="/MiPedido" element={<MiPedido />} />
          <Route path="/SobreNosotros" element={<SobreNosotros/>}/>
          <Route path="/aTenerEnCuenta" element={<ATEC/>}/>
        </Routes>
      </div>
      <footer>
        <label>@Contactos via: Facebook,Instagram,Whatsap,Locales,etc.</label>
        <label>Datos de creador de la web (yo) y contactos</label>
      </footer>
    </Router>
  );
}

export default App;
