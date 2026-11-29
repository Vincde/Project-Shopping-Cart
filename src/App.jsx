import NavBar from "./components/navBar/NavBar"
import { useParams } from "react-router";
import Home from "./components/home/Home"
import "./App.css"
import { useItemsFetching } from "./components/useItemsFetching";
import Cart from "./components/cart/Cart";
import Checkout from "./components/checkout/Checkout";
import useCart from "./components/useCart";
import Shop from "./components/shop/Shop";

function App() {
  const { location } = useParams();

  const {items, error, loading} = useItemsFetching();
  const {cart, setCart, handleAddItemToCart, handleChangeCart, changeCheck} = useCart();
  let homeArray = randomizeHomeArray();
  

  function randomizeHomeArray() {
    let homeArray = [];
    let exclude = [];
    if(items){
      for(let i = 1; i <= 6; i++){
        let random = Math.floor(Math.random() * 20) + 1;
        while(exclude.includes(random)){
          random = Math.floor(Math.random() * 20) + 1;
        }
        exclude.push(random);
        const elem = items.find((el) => el.id === random);
        homeArray.push({...elem});
      }
      console.log(homeArray)
      return homeArray;
    }
    return [];
  }

 return(
  <div>
    <NavBar cart={cart}></NavBar>
    { loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>A network error was encountered</p>
      ) : location === "home" ? (
        <Home items={ homeArray } handleAddItemToCart={handleAddItemToCart}></Home>
      ) : location === "cart" ? (
        <Cart cart={ cart } handleChangeCart={handleChangeCart} changeCheck={changeCheck}></Cart>
      ) : location === "checkout" ? (
        <Checkout cart={ cart } setCart={setCart} ></Checkout>
      ) : location === "shop" ? (
        <Shop items={ items } handleAddItemToCart={handleAddItemToCart}></Shop>
      ) : null
    }
    
  </div>
  )
}

export default App
