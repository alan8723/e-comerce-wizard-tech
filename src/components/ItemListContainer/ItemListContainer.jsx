import ItemList from '../ItemList/ItemList';
import './ItemListContainer.css';
import useProducts from '../../Hoocks/useProduct';

const ItemListContainer = ({ greeting }) => {
  const { loading, products, error } = useProducts('https://fakestoreapi.com/products');

  if (loading) {
    return (<h4>Cargando Productos...</h4>)
  }
  if (error != null) {
    return (<h4>{error}</h4>)
  }

  return (
    <section className="catalog-section">
      <h2 className="catalog-title">{greeting}</h2>

      <ItemList items={products} />
    </section>
  );
};

export default ItemListContainer;