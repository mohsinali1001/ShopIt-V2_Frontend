import React from "react";
import { Route } from "react-router-dom";
import ProtectedRoutes from "../auth/ProtectedRoutes";
import DashBoard from "../admin/DashBoard";
import ListProducts from "../admin/ListProducts";
import NewProduct from "../admin/NewProduct";
import UpdateProduct from "../admin/UpdateProduct";
import UploadImages from "../admin/UploadImages";
import ListOrder from "../admin/ListOrder";
import ProcessOrder from "../admin/ProcessOrder";
import ListUsers from "../admin/ListUsers";
import UpdateUser from "../admin/UpdateUser";
import ProductReviews from "../admin/ProductReviews";

const AdminRoutes = () => {
  return (
    <>
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoutes admin={true}>
            <DashBoard />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/admin/products"
        element={
          <ProtectedRoutes admin={true}>
            <ListProducts />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/admin/product/new"
        element={
          <ProtectedRoutes admin={true}>
            <NewProduct />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/products/:id"
        element={
          <ProtectedRoutes admin={true}>
            <UpdateProduct />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/products/:id/upload_images"
        element={
          <ProtectedRoutes admin={true}>
            <UploadImages />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/orders"
        element={
          <ProtectedRoutes admin={true}>
            <ListOrder />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/orders/:id"
        element={
          <ProtectedRoutes admin={true}>
            <ProcessOrder />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoutes admin={true}>
            <ListUsers />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/users/:id"
        element={
          <ProtectedRoutes admin={true}>
            <UpdateUser />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/admin/reviews"
        element={
          <ProtectedRoutes admin={true}>
            <ProductReviews />
          </ProtectedRoutes>
        }
      />
    </>
  );
};

export default AdminRoutes;
