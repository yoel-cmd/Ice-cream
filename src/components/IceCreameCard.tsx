import { useState } from "react";
import "../App.css";
import type { CardProp } from "../interface/card.ts";

export default function Card(props: CardProp) {
  const [count, setCount] = useState(0);
  const [stock, setStock] = useState(props.stock);
  return (
    <div className="ics-cream">
      <h2>{props.nameIceCream}</h2>
      <img src={props.UrlImg} alt="" />
      <p>price: {props.price}</p>
      <button
        onClick={() => {
          if (stock != 0) {
            setCount(count + 1);
            setStock(stock - 1);            
            props.useCount((c:number) => c + 1);
            props.usePrice((p:number) => p + props.price);
          }
          else{
            alert("Out of stock");
            
          }
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          if (count != 0) {
            setCount(count - 1);
            setStock(stock + 1);
            props.useCount((c: number) => c - 1);
            props.usePrice((p:number) => p - props.price);
          }
          else{
            alert("You can't reduce the count less than 0");
          }
        }}
      >
        -
      </button>
      <p>Count: {count}</p>
      <p>Stock: {stock}</p>
    </div>
  );
}
