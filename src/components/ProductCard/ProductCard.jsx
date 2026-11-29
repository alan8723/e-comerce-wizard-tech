import './ProductCard.css';
import { useState } from 'react';

const ProductCard = ({ categoria, titulo, descripcion, precio, imagen, stock =5}) => {
  const [favorito, setFavorito] = useState(false);
  const [cantidadDisponible, setCantidad] = useState(stock);

  function addToFavorite(){
    setFavorito(!favorito)
  }
  function addToCart() {
    if (cantidadDisponible > 0) {
      setCantidad(cantidadDisponible - 1);
    }
  }
  function removeFromCart() {
    if (cantidadDisponible < stock) {
      setCantidad(cantidadDisponible + 1);
    }
  }
  return (
    <article className="product-card">
      
      <div className="product-header">
        
        <div className="product-image-box">
          <img src={imagen} alt={titulo} className="product-image" />
        </div>
      </div>

      
      <div className="product-body">
        <span className="product-favorite" onClick={addToFavorite}>
          
        </span>
        <span className="product-category">{categoria}</span>
        <h3 className="product-title">{titulo}</h3>
        <p className="product-description">{descripcion}</p>

        <p className="product-quantity">Cantidad: {cantidadDisponible}</p>

        <div className="product-footer">
          <span className="product-price">${precio}</span>
          <button 
            className="btn-remove-unit" 
            onClick={removeFromCart}
            disabled={cantidadDisponible === stock}
          >
            Quitar del carrito
          </button>
          <button className="btn-add-cart " 
          onClick={addToCart}
          disabled={cantidadDisponible === 0}>
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
};
export default ProductCard;