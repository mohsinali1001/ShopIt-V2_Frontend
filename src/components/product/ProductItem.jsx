import React from "react";

import { Link } from "react-router-dom";

import StarRating from "./StarRating";

const ProductItem = ({ product, columnSize }) => {
  if (!product) return null;

  return (
    <div className={`col-sm-12 col-md-6 col-lg-${columnSize} my-3`}>
      <div className="card p-3 rounded">
        <img
          className="card-img-top mx-auto"
          src={
            product?.images?.[0]?.url ||
            process.env.PUBLIC_URL + "/images/default_product.png"
          }
          alt={product?.name || "Product"}
          onError={(e) => {
            console.log("Image failed to load, using default");
            e.target.onerror = null; // prevent infinite loop
            e.target.src =
              process.env.PUBLIC_URL + "/images/default_product.png";
          }}
        />

        <div className="card-body ps-3 d-flex justify-content-center flex-column">
          <h5 className="card-title">
            <Link to={`/product/${product?._id}`}>{product?.name}</Link>
          </h5>
          <div className="ratings mt-auto d-flex">
            <StarRating
              rating={product?.ratings || 0}
              maxRating={5}
              color="#ffb829"
              size="16px"
            />
            <span id="no_of_reviews" className="pt-2 ps-2">
              {" "}
              ({product?.numberOfreviews})
            </span>
          </div>
          <p className="card-text mt-2">${product?.price}</p>
          <Link
            to={`/product/${product?._id}`}
            id="view_btn"
            className="btn btn-block"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
