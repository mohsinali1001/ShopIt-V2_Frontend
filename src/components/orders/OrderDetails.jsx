import React, { Fragment, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import ReactMetaData from "../layout/ReactMetaData";
import WebLoader from "../layout/WebLoader";

import { useOrderDetailsQuery } from "../../redux/api/orderApi";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

const OrderDetails = ({ match }) => {
  const params = useParams();
  const { data, isLoading, error } = useOrderDetailsQuery(params?.id);

  const { user } = useSelector((state) => state.auth);

  const order = data?.order || {};

  const { shippingInfo, orderItems, paymentInfo, totalAmount, orderStatus } =
    order;

  const isPaid = paymentInfo?.status === "paid" ? true : false;

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message);
    }
  }, [error]);

  if (isLoading) return <WebLoader />;

  const handleInvoiceDownload = () => {
    // Invoice download logic can be implemented here
    console.log("Downloading invoice for order:", order._id);
  };

  return (
    <Fragment>
      <ReactMetaData title={"Order Details"} />
      <div className="container-fluid px-4 py-5">
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="display-6 fw-bold text-dark mb-2">
                  Order Details
                </h1>
                <p className="text-muted mb-0">
                  Order ID:{" "}
                  <span className="fw-bold text-primary">{order._id}</span>
                </p>
              </div>
              <button
                className="btn btn-success btn-lg px-4 py-3 shadow-sm"
                onClick={handleInvoiceDownload}
                style={{
                  backgroundColor: "#28a745",
                  borderColor: "#28a745",
                  borderRadius: "12px",
                  fontWeight: "600",
                }}
              >
                <i className="fas fa-file-invoice me-2"></i>
                Download Invoice
              </button>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Order Overview Card */}
          <div className="col-lg-4">
            <div
              className="card border-0 shadow-lg h-100"
              style={{ borderRadius: "16px" }}
            >
              <div
                className="card-header bg-gradient-primary text-white border-0"
                style={{
                  borderRadius: "16px 16px 0 0",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
              >
                <h5 className="mb-0 fw-bold">
                  <i className="fas fa-info-circle me-2"></i>
                  Order Overview
                </h5>
              </div>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Customer</span>
                  <span className="fw-bold text-dark">{user?.name}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Phone</span>
                  <span className="fw-bold text-dark">
                    {shippingInfo?.phoneNo || "N/A"}
                  </span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Total Amount</span>
                  <span className="fw-bold text-success fs-5">
                    ${totalAmount}
                  </span>
                </div>
                <hr className="my-3" />
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Payment Status</span>
                  <span
                    className={`badge ${
                      isPaid ? "bg-success" : "bg-danger"
                    } px-3 py-2`}
                  >
                    {paymentInfo?.status?.toUpperCase()}
                  </span>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted">Order Status</span>
                  <span
                    className={`badge ${
                      order.orderStatus &&
                      String(order.orderStatus).includes("Delivered")
                        ? "bg-success"
                        : "bg-warning"
                    } px-3 py-2`}
                  >
                    {orderStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Information Card */}
          <div className="col-lg-8">
            <div
              className="card border-0 shadow-lg h-100"
              style={{ borderRadius: "16px" }}
            >
              <div
                className="card-header bg-gradient-info text-white border-0"
                style={{
                  borderRadius: "16px 16px 0 0",
                  background:
                    "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)",
                }}
              >
                <h5 className="mb-0 fw-bold">
                  <i className="fas fa-shipping-fast me-2"></i>
                  Shipping Information
                </h5>
              </div>
              <div className="card-body p-4">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-bold">
                        DELIVERY ADDRESS
                      </label>
                      <p className="mb-0 fw-bold text-dark fs-6">
                        {shippingInfo?.address}, {shippingInfo?.zipCode},{" "}
                        {shippingInfo?.country}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-bold">
                        CONTACT NUMBER
                      </label>
                      <p className="mb-0 fw-bold text-dark fs-6">
                        {shippingInfo?.phoneNo || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items Section */}
        <div className="row mt-4">
          <div className="col-12">
            <div
              className="card border-0 shadow-lg"
              style={{ borderRadius: "16px" }}
            >
              <div
                className="card-header bg-gradient-secondary text-white border-0"
                style={{
                  borderRadius: "16px 16px 0 0",
                  background:
                    "linear-gradient(135deg, #636e72 0%, #2d3436 100%)",
                }}
              >
                <h5 className="mb-0 fw-bold">
                  <i className="fas fa-shopping-cart me-2"></i>
                  Order Items ({orderItems?.length || 0} items)
                </h5>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead
                      style={{
                        background:
                          "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                      }}
                    >
                      <tr>
                        <th
                          className="border-0 py-4 px-4 fw-bold text-dark"
                          style={{ width: "15%" }}
                        >
                          <i className="fas fa-image me-2 text-muted"></i>
                          Product
                        </th>
                        <th
                          className="border-0 py-4 px-4 fw-bold text-dark"
                          style={{ width: "35%" }}
                        >
                          <i className="fas fa-tag me-2 text-muted"></i>Details
                        </th>
                        <th
                          className="border-0 py-4 px-4 fw-bold text-dark text-center"
                          style={{ width: "15%" }}
                        >
                          <i className="fas fa-dollar-sign me-2 text-muted"></i>
                          Price
                        </th>
                        <th
                          className="border-0 py-4 px-4 fw-bold text-dark text-center"
                          style={{ width: "15%" }}
                        >
                          <i className="fas fa-layer-group me-2 text-muted"></i>
                          Quantity
                        </th>
                        <th
                          className="border-0 py-4 px-4 fw-bold text-dark text-end"
                          style={{ width: "20%" }}
                        >
                          <i className="fas fa-calculator me-2 text-muted"></i>
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderItems &&
                        orderItems.map((item, index) => (
                          <tr
                            key={item.product}
                            className={index % 2 === 0 ? "table-light" : ""}
                          >
                            <td className="py-4 px-4">
                              <div className="d-flex justify-content-center">
                                <img
                                  src={
                                    item.image || "/images/default_product.png"
                                  }
                                  alt={item.name}
                                  className="img-thumbnail border-0 shadow-sm"
                                  style={{
                                    width: "80px",
                                    height: "80px",
                                    objectFit: "cover",
                                    borderRadius: "12px",
                                  }}
                                  onError={(e) => {
                                    e.target.src =
                                      "/images/default_product.png";
                                  }}
                                />
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Link
                                to={`/product/${item.product}`}
                                className="text-decoration-none fw-bold text-dark fs-6"
                              >
                                {item.name}
                              </Link>
                              <br />
                              <small className="text-muted">
                                Product ID: {item.product}
                              </small>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className="fw-bold text-success fs-5">
                                ${item.price}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span
                                className="badge bg-primary px-3 py-2 fs-6"
                                style={{ borderRadius: "8px" }}
                              >
                                {item.quantity}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-end">
                              <span className="fw-bold text-primary fs-5">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                    <tfoot
                      style={{
                        background:
                          "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                      }}
                    >
                      <tr>
                        <td
                          colSpan="4"
                          className="py-4 px-4 text-end fw-bold fs-5 text-dark"
                        >
                          <i className="fas fa-receipt me-2"></i>Grand Total:
                        </td>
                        <td className="py-4 px-4 text-end">
                          <span className="fw-bold text-success fs-4">
                            ${totalAmount}
                          </span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default OrderDetails;
