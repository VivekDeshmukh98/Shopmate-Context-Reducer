import "./ProductCard.css";
import { useCart } from "../context/CartContext";
import { useState,useEffect } from "react";

export const ProductCard = ({product}) => {
  
  const {name, price, image} = product;
  const { addToCart,cartList,removeFromCart } = useCart();
  const [isInCart, setIsInCart] = useState(false);

  useEffect(()=>{
    const productIsInCart = cartList.find(item => item.id === product.id);
   
    if(productIsInCart){
      setIsInCart(true);
    }else{
      setIsInCart(false);
    }
  },[cartList, product.id]);

  return (
    <div className="productCard">
      <img src={image} alt={name} />
      <p className="name">{name}</p>
      <div className="action">
        <p>${price}</p>
        {isInCart ? (
          <button className="remove" onClick={()=>removeFromCart(product)}>Remove</button>
        ) : (
          <button onClick={() => addToCart(product)}>Add To Cart</button>
        )}
      </div>
    </div>
  )
}
