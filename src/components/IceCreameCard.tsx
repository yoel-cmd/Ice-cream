import { useState } from "react";
// import "../style/style.css"
import "../App.css";

export default function Card(props: {
  nameIceCream: string;
  UrlImg: string;
  stock: number;
  price: number;
  useCount:any;
  usePrice:any;
}) {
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
        }}
      >
        -
      </button>
      <p>Count: {count}</p>
      <p>Stock: {stock}</p>
    </div>
  );
}
