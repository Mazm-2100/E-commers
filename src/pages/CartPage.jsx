import { useState } from "react";
import { userCart, domain } from "../store";

export default function CartPage() {
  const { value: cartProducts } = userCart();
  const [products, setProducts] = useState(cartProducts);
  console.log(cartProducts);
  const deleteProduct = (id) => {
    const newProducts = products.filter((p) => p.documentId !== id);
    setProducts(newProducts);
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 items-center w-full ">
      <div className="container w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-3 place-items-center">
        {products.map((el) => (
          <div
            key={el.documentId}
            className="card w-96 md:w-90 lg:w-96 shadow border bg-gray-100 border-gray-300 "
            style={{ height: "32rem" }}
          >
            <div className="w-full h-2/3">
              <img
                alt="Shoes"
                className="w-full h-full rounded-t-[5px]"
                style={{ objectFit: "cover" }}
                src={domain + el.img.url}
              />
            </div>
            <div className="card-body h-1/3 w-full">
              <h2 className="card-title">{el.name}</h2>
              <p>{el.price} $</p>
              <div className="card-actions justify-end">
                <button
                  className="btn btn-error"
                  onClick={() => deleteProduct(el.documentId)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
