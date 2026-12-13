import './Itemlist.css'
import Item from '../Item/Item'

const ItemList = ({ items }) => {

    return (
        <section className="catalog-section">


            <div className="products-grid">
                {items.map((item) => (
                    <Item
                        key={item.id}
                        categoria={item.category}
                        titulo={item.title}
                        descripcion={item.description}
                        precio={item.price}
                        imagen={item.image}
                        stock={item.stock ? item.stock : 4}
                    />
                ))}
            </div>
        </section>
    )
}

export default ItemList