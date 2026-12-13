import {useState, useEffect} from 'react';

const useProducts = (url) => {
    const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);


  useEffect(() => {
    const featchProduct = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Error: no pudimos obtener los productos.');
        }
        const data = await response.json()
        setProducts(data);

      } catch (err) {
        setError(err.message);
      }
      finally {
        setLoading(false)
      }
    }
    featchProduct();

  }, []);

    return { loading, products, error };
};

export default useProducts;