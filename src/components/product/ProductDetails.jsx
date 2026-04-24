import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import WebLoader from "../layout/WebLoader";
import { useGetProductsDetailsQuery } from "../../redux/api/productsApi";
import StarRating from "./StarRating";
import { useDispatch, useSelector } from "react-redux";
import { setCartItem } from "../../redux/features/cartSlice";
import ReactMetaData from "../layout/ReactMetaData";
import NewReview from "../review/NewReview";
import ListReviews from "../review/ListReviews";
import NotFound from "../layout/NotFound";

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState("");

  const params = useParams();

  const dispatch = useDispatch();
  const { data, isLoading, error, isError } = useGetProductsDetailsQuery(
    params?.id
  );
  const product = data?.product;

  const { isAuthenticated } = useSelector((state) => state.auth);
  // Local state should be declared before any conditional returns
  useEffect(() => {
    setActiveImage(
      product?.images[0]
        ? product?.images?.[0]?.url
        : "/images/default_product.png"
    );
  }, [product]);

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  }, [isError, error]);

  const increaseQTY = () => {
    const count = document.querySelector(".count");

    if (count.valueAsNumber >= product?.stock) return;

    const qty = count.valueAsNumber + 1;
    setQuantity(qty);
  };
  const decreaseQTY = () => {
    const count = document.querySelector(".count");

    if (count.valueAsNumber <= 1) return;

    const qty = count.valueAsNumber - 1;
    setQuantity(qty);
  };

  const setItemsToCart = () => {
    const cartItem = {
      product: product?._id,
      name: product?.name,
      price: product?.price,
      image: product?.images?.[0]?.url || "/images/default_product.png",
      stock: product?.stock,
      quantity,
    };
    dispatch(setCartItem(cartItem));
    toast.success("Item Added To Cart");
  };

  
  if (isLoading) return <WebLoader />;
  if(error && error?.status == 404)
  {
    return <NotFound/>
  }
  
  return (
    <>
      <ReactMetaData title={product?.name || "Loading..."} />
      <div className="row d-flex justify-content-around">
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
          <div className="p-3">
            <img
              className="d-block w-100"
              src={
                activeImage ||
                process.env.PUBLIC_URL + "/images/default_product.png"
              }
              alt={product?.name || "Product image"}
              width="340"
              height="390"
              onError={(e) => {
                // console.log("Main product image failed, using default");
                e.target.onerror = null; // avoid infinite loop
                e.target.src =
                  process.env.PUBLIC_URL + "/images/default_product.png";
              }}
            />
          </div>
          <div className="row justify-content-start mt-5">
            {product?.images?.map((img, index) => (
              <div className="col-2 ms-4 mt-2" key={img?.public_id || index}>
                <a role="button">
                  <img
                    className={`d-block border rounded p-3 cursor-pointer ${
                      img?.url === activeImage ? "border-warning" : ""
                    }`}
                    height="100"
                    width="100"
                    src={
                      img?.url ||
                      process.env.PUBLIC_URL + "/images/default_product.png"
                    }
                    alt={product?.name || `Product thumbnail ${index + 1}`}
                    onError={(e) => {
                      // console.log("Thumbnail failed, using default");
                      e.target.onerror = null;
                      e.target.src =
                        process.env.PUBLIC_URL + "/images/default_product.png";
                    }}
                    onClick={() => setActiveImage(img?.url)}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-lg-5 mt-5">
          <h3>{product?.name}</h3>
          <p id="product_id">Product # {product?._id}</p>

          <hr />

          <div className="d-flex">
            <div className="star-ratings">
              <StarRating
                rating={product?.ratings || 0}
                maxRating={5}
                color="#ffb829"
                size="16px"
              />
            </div>
            <span id="no-of-reviews" className="pt-1 ps-2">
              {" "}
              ({product?.numberOfreviews} Reviews){" "}
            </span>
          </div>
          <hr />

          <p id="product_price">${product?.price}</p>
          <div className="stockCounter d-inline">
            <span className="btn btn-danger minus" onClick={decreaseQTY}>
              -
            </span>
            <input
              type="number"
              className="form-control count d-inline"
              value={quantity}
              readOnly
            />
            <span className="btn btn-primary plus" onClick={increaseQTY}>
              +
            </span>
          </div>
          <button
            type="button"
            id="cart_btn"
            className="btn btn-primary d-inline ms-4"
            disabled={product?.stock <= 0}
            onClick={setItemsToCart}
          >
            Add to Cart
          </button>

          <hr />

          <p>
            Status:{" "}
            <span
              id="stock_status"
              className={product?.stock > 0 ? "greenColor" : "redColor"}
            >
              {product?.stock > 0 ? "In Stock" : "Out Of Stock"}
            </span>
          </p>

          <hr />

          <h4 className="mt-2">Description:</h4>
          <p>{product?.description}</p>
          <hr />
          <p id="product_seller mb-3">
            Sold by: <strong>{product?.seller}</strong>
          </p>

          {isAuthenticated ? (
            <NewReview productId={product?._id} />
          ) : (
            <div className="alert alert-danger my-5" type="alert">
              Login to post your review.
            </div>
          )}
        </div>
      </div>
      {product?.reviews?.length > 0 && (
        <ListReviews reviews={product?.reviews} />
      )}
    </>
  );
};

export default ProductDetails;
