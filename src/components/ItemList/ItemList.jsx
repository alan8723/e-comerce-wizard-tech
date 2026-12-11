import './Itemlist.css'
import Item from '../Item/Item'

const ItemList = ({ items }) => {

    return (
        <section className="catalog-section">


            <div className="products-grid">
                {items.map((item) => (
                    <Item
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