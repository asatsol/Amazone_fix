import "./Product.css";

function Product(props) {
  return (
    <div className="product">
      <div className="product_info">
        <p>{props.Title}</p>
        <p className="product_price">
          <small>$</small>
          <strong>{props.price}</strong>
        </p>
        <div className="product_rating">
          <p>⭐⭐⭐⭐⭐</p>
        </div>
      </div>
      <img src={props.image} alt={props.Title} />
      <button>Add to Basket</button>
    </div>
  );
}

export default Product;
