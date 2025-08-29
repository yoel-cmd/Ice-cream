export default function Cart(props: { count: number; price: number }) {
  return (
    <footer>
      {!props.count ? (
        <p>Your cart is empty. Please add items.</p>
      ) : (
        <div className="cart">
          <h2>Your Cart</h2>
          <p>Items in Cart: {props.count}</p>
          <p>Total Price: {props.price}</p>
        </div>
      )}
    </footer>
  );
}

  //   <footer
  //   {props.const ?
  //     <p>Your cart is empty</p>
  //   }
  //   else
  //   <div className="cart">
  //     <h2>Your Cart</h2>
  //     <p>Items in Cart: {props.count}</p>
  //     <p>Total Price: {props.price}</p>
  //   </div>
  // );

