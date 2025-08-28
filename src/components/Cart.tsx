// import "../style/style.css"
export default function Cart(props: { count: number; price: number }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <p>Items in Cart: {props.count}</p>
      <p>Total Price: {props.price}</p>
    </div>
  );
}
