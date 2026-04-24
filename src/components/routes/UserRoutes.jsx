import React from "react";
import { Route } from "react-router-dom";
import ProductDetails from "../product/ProductDetails";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Profile from "../user/Profile";
import UpdateUserProfile from "../user/UpdateUserProfile";
import ProtectedRoutes from "../auth/ProtectedRoutes";
import UploadAvatar from "../user/UploadAvatar";
import UpdatePassword from "../user/UpdatePassword";
import ForgotPassword from "../auth/ForgotPassword";
import ResetPassword from "../auth/ResetPassword";
import Cart from "../cart/Cart";
import Shipping from "../cart/Shipping";
import ConfirmOrder from "../cart/ConfirmOrder";
import PaymentMethod from "../cart/PaymentMethod";
import MyOrders from "../orders/MyOrders";
import OrderDetails from "../orders/OrderDetails";
import Invoice from "../invoice/Invoice";
import Home from "../layout/Home";

const UserRoutes = () => {
  return (
    <>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/password/forgot" element={<ForgotPassword />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />

      <Route
        path="/me/profile"
        element={
          <ProtectedRoutes>
            <Profile />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/me/update_profile"
        element={
          <ProtectedRoutes>
            <UpdateUserProfile />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/me/upload_avatar"
        element={
          <ProtectedRoutes>
            <UploadAvatar />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/me/update_password"
        element={
          <ProtectedRoutes>
            <UpdatePassword />
          </ProtectedRoutes>
        }
      />

      <Route path="/cart" element={<Cart />} />

      <Route
        path="/shipping"
        element={
          <ProtectedRoutes>
            <Shipping />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/confirm_order"
        element={
          <ProtectedRoutes>
            <ConfirmOrder />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/payment_method"
        element={
          <ProtectedRoutes>
            <PaymentMethod />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/me/orders"
        element={
          <ProtectedRoutes>
            <MyOrders />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/me/order/:id"
        element={
          <ProtectedRoutes>
            <OrderDetails />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/invoice/order/:id"
        element={
          <ProtectedRoutes>
            <Invoice />
          </ProtectedRoutes>
        }
      />
    </>
  );
};

export default UserRoutes;
