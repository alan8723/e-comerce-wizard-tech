import './Widget.css';
import iconStore from '../../assets/icon-store.png';

const Widget = ({ cantidad = 5 }) => {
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

export default Widget;