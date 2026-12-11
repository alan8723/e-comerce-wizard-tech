import { useState } from 'react';
import { useEffect } from 'react';
import {getProducts} from '../../mock/Mock';
import ItemList from '../ItemList/ItemList';
import './ItemListContainer.css';


const ItemListContainer = ({ greeting }) => {

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = getProducts();
    data.then((res) => {
      setItems(res);
      setLoading(false);
    });

  }, []); //use como array de dependencias un array vacio para que se ejecute solo una vez de lo contrario se ejecutaria siempre

  if (loading) {
    return (<h4>Cargando Productos...</h4>)
  }

  return (
    <section className="catalog-section">
      <h2 className="catalog-title">{greeting}</h2>

      <ItemList items={items} />
    </section>
  );
};

export default ItemListContainer;