import React from "react";
import ReactMetaData from "../layout/ReactMetaData";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { calculateOrderCost } from "../../helpers/helpers";
import CheckOutSteps from "./CheckOutSteps";

const ConfirmOrder = () => {
  const { user } = useSelector((state) => state.auth);
  const { shippingInfo, cartItems } = useSelector((state) => state.cart);

  const { itemsPrice, shippingPrice, taxPrice, totalCost } =
    calculateOrderCost(cartItems);

  return (
    <>
      <ReactMetaData title={"Confirm Order"} />

      <CheckOutSteps shipping confirmOrder />
      <div className="row d-flex justify-content-between">
        <div className="col-12 col-lg-8 mt-5 order-confirm">
          <h4 className="mb-3">Shipping Info</h4>
          <p>
            <b>Name:</b> {user?.name}
          </p>
          <p>
            <b>Phone:</b> {shippingInfo?.phoneNo}
          </p>
          <p className="mb-4">
            <b>Address:</b> {shippingInfo?.address}, {shippingInfo?.zipCode},
            {shippingInfo?.country}
          </p>

          <hr />
          <h4 className="mt-4">Your Cart Items:</h4>

          {cartItems?.map((item, index) => (
            <React.Fragment key={index}>
              <hr />
              <div className="cart-item my-1">
                <div className="row">
                  <div className="col-4 col-lg-2">
                    <img
                      src={
                        item?.image ||
                        process.env.PUBLIC_URL + "/images/default_product.png"
                      }
                      alt={item.name || "Product"}
                      height="90"
                      width="115"
                      onError={(e) => {
                        console.log("Cart image failed, using default");
                        e.target.onerror = null; // prevent infinite loop
                        e.target.src =
                          process.env.PUBLIC_URL +
                          "/images/default_product.png";
                      }}
                    />
                  </div>

                  <div className="col-5 col-lg-6">
                    <Link to={`/product/${item?.product}`}>{item?.name}</Link>
                  </div>

                  <div className="col-4 col-lg-4 mt-4 mt-lg-0">
                    <p>
                      {item?.quantity} x ${item?.price}={" "}
                      <b>${(item?.quantity * item?.price).toFixed(2)}</b>
                    </p>
                  </div>
                </div>
              </div>
              <hr />
            </React.Fragment>
          ))}
        </div>

        <div className="col-12 col-lg-3 my-4">
          <div id="order_summary">
            <h4>Order Summary</h4>
            <hr />
            <p>
              Subtotal:{" "}
              <span className="order-summary-values">${itemsPrice}</span>
            </p>
            <p>
              Shipping:{" "}
              <span className="order-summary-values">${shippingPrice}</span>
            </p>
            <p>
              Tax: <span className="order-summary-values">${taxPrice}</span>
            </p>

            <hr />

            <p>
              Total: <span className="order-summary-values">${totalCost}</span>
            </p>

            <hr />
            <Link
              to="/payment_method"
              id="checkout_btn"
              className="btn btn-primary w-100"
            >
              Proceed to Payment
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmOrder;
