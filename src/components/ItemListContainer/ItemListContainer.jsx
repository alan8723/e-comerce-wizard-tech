import { useState } from 'react';
import { useEffect } from 'react';
import { getProducts } from '../../mock/Mock';
import ItemList from '../ItemList/ItemList';
import './ItemListContainer.css';


const ItemListContainer = ({ greeting }) => {

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);


  useEffect(() => {
    const featchProduct = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');

        if (!response.ok) {
          throw new Error('Error: no pudimos obtener los productos.');
        }
        const data = await response.json()
        setItems(data);

      } catch (err) {
        setError(err.message);
      }
      finally {
        setLoading(false)
      }
    }
    featchProduct();

  }, []); //use como array de dependencias un array vacio para que se ejecute solo una vez de lo contrario se ejecutaria siempre

  if (loading) {
    return (<h4>Cargando Productos...</h4>)
  }
  if (error != null) {
    return (<h4>{error}</h4>)
  }

  return (
    <section className="catalog-section">
      <h2 className="catalog-title">{greeting}</h2>

      <ItemList items={items} />
    </section>
  );
};

export default ItemListContainer;