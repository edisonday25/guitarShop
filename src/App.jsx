import { useState } from "react";
import Header from "./components/Header";
import Guitar from "./components/Guitar";

import { db } from "./data/db";
import { useEffect } from "react";
function App() {
  const initialCart = () => {
    const localCart = localStorage.getItem("cart");
    if (localCart) {
      return JSON.parse(localCart);
    }
    return [];
  };
  const [data] = useState(db);
  const [cart, setCart] = useState(initialCart());

  useEffect(() => {
    const localCart = localStorage.setItem("cart", JSON.stringify(cart));
    if (localCart) {
      setCart(JSON.parse(localCart));
    }
  }, [cart]);

  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  function addToCart(item) {
    const existItem = cart.findIndex((product) => product.id === item.id);

    if (existItem >= 0) {
      // Incrementamos cantidad sin mutar el original
      const updateCart = cart.map((product) => {
        if (product.id === item.id && product.cantidad < MAX_ITEMS) {
          return { ...product, cantidad: product.cantidad + 1 };
        }
        return product;
      });
      setCart(updateCart);
    } else {
      // Creamos una copia del item y le agregamos la propiedad cantidad
      const newItem = { ...item, cantidad: 1 };
      setCart([...cart, newItem]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function addOneProduct(id) {
    setCart(
      cart.map((item) => {
        if (item.id === id && item.cantidad < MAX_ITEMS) {
          return { ...item, cantidad: item.cantidad + 1 };
        }
        return item;
      }),
    );
  }

  function removeOneProduct(id) {
    setCart(
      cart.map((item) => {
        if (item.id === id && item.cantidad > MIN_ITEMS) {
          return { ...item, cantidad: item.cantidad - 1 };
        }
        return item;
      }),
    );
  }

  function removeAllProducts() {
    setCart([]);
  }
  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        addOneProduct={addOneProduct}
        removeOneProduct={removeOneProduct}
        removeAllProducts={removeAllProducts}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
