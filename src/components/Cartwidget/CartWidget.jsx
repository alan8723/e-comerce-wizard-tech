import './CartWidget.css';
import iconStore from '../../../public/icon-store.png';

const CartWidget = ({ cantidad = 5 }) => {
  return (
    <div className="widget-container">

      <div className="widget-icon-wrapper">
        <img src={iconStore} alt="Carrito" className="widget-icon" />
        <span className="badge">{cantidad}</span>
      </div>


      <button className="widget-button" aria-label="Ver carrito">
        Ver carrito
      </button>
    </div>
  );
};

export default CartWidget;