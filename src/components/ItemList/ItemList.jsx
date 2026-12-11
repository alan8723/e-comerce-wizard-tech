import './Itemlist.css'
import ProductCard from '../ProductCard/ProductCard'

const ItemList = ({ product }) => {

    return (
        <section className="catalog-section">


            <div className="products-grid">
                {product.map((item) => (
                    <ProductCard
                        key={item.id}
                        categoria={item.categoria}
                        titulo={item.titulo}
                        descripcion={item.descripcion}
                        precio={item.precio}
                        imagen={item.imagen}
                    />
                ))}
            </div>
        </section>
    )
}

export default ItemList