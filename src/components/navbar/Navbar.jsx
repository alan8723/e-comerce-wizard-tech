import './Navbar.css';
import CartWidget from '../CartWidget/CartWidget';

function Navbar() {

  return (

    <div className="navbar">
      <div className="navbar-brand">

        <a href="/">
          <h1>Wizard Tech</h1>
        </a>
      </div>

      <div className="navbar-links">
        <a href="/">Servicio técnico</a>
        <a href="/">Modulos</a>
        <a href="/">Accesorios</a>
        <a href="/">Contacto</a>
      </div>

      <CartWidget />

    </div>
  );

}

export default Navbar;