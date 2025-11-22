import toast from "react-hot-toast";
import { userCart } from "../store";
import { Link } from "react-router-dom";
import noImg from "../assets/b170870007dfa419295d949814474ab2_w.jpeg";

export default function ProductCard({ product }) {
  let domain = "http://82.112.241.233:2500";
  const { addToCart } = userCart();
  return (
    <div className="bg-gray-50 w-[25rem] rounded-[7px] flex flex-col " style={{height:"37rem"}}>
      <div className="w-full h-2/3">
        <img
          alt="Shoes"
          className="w-full h-full rounded-t-[7px]"
          style={{ objectFit: "cover" }}
          src={product.img ? domain + product?.img?.url : noImg}
        />
      </div>
      <div className="h-1/3 w-full flex flex-col justify-between p-4">
        <h1>{product.name}</h1>
        <p>{product.price} $</p>
        <Link className="cursor-pointer" to={`/product/${product.documentId}`}>
          Show Details
        </Link>
        <button
          onClick={() => {
            addToCart({ ...product, qty: 1 });
            toast.success("Added To Cart!");
          }}
          className="btn btn-neutral w-full"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}
