import React, { useEffect, useState } from "react";
import UserLayout from "../layout/UserLayout";
import { useUpdatePasswordMutation } from "../../redux/api/userApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ReactMetaData from "../layout/ReactMetaData";

const UpdatePassword = () => {
  const [oldPassword, setoldPassword] = useState("");
  const [Password, setPassword] = useState("");

  const navigate = useNavigate();

  const [UpdatePassword, { isLoading, error, isSuccess }] =
    useUpdatePasswordMutation();

  useEffect(() => {
    if (error) {
      toast.error(
        error?.data?.message || error?.error || "Something went wrong"
      );
    }
    if (isSuccess) {
      toast.success("Password Updated");
      navigate("/me/profile");
    }
  }, [error, isSuccess]);

  const submitHandler = (e) => {
    e.preventDefault();

    const userData = {
      oldPassword,
      Password,
    };

    UpdatePassword(userData);
  };

  return (
    <>
      <ReactMetaData title={"Update Password"} />
      <UserLayout>
        <div className="row wrapper">
          <div className="col-10 col-lg-8">
            <form className="shadow rounded bg-body" onSubmit={submitHandler}>
              <h2 className="mb-4">Update Password</h2>
              <div className="mb-3">
                <label for="old_password_field" className="form-label">
                  Old Password
                </label>
                <input
                  type="password"
                  id="old_password_field"
                  className="form-control"
                  value={oldPassword}
                  onChange={(e) => setoldPassword(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="new_password_field" className="form-label">
                  New Password
                </label>
                <input
                  type="password"
                  id="new_password_field"
                  className="form-control"
                  value={Password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn update-btn w-100"
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </UserLayout>
    </>
  );
};

export default UpdatePassword;
