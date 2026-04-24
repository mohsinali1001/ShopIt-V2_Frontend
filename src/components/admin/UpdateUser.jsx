import React, { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import {
  useGetUserDetailsQuery,
  useUpdateAdminUserMutation,
} from "../../redux/api/userApi";
import ReactMetaData from "../layout/ReactMetaData";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();

  const params = useParams();

  const { data } = useGetUserDetailsQuery(params?.id);

  const [updateAdminUser, { error, isLoading, isSuccess }] =
    useUpdateAdminUserMutation();

  useEffect(() => {
    if (data?.user) {
      setName(data?.user?.name);
      setEmail(data?.user?.email);
      setRole(data?.user?.role);
    }

    if (error) {
      toast.error(error?.data?.message);
    }

    if (isSuccess) {
      toast.success("User Updated Successfully");
      navigate("/admin/users");
    }
  }, [data, error, isSuccess]);

  const submitHandler = (e) => {
    e.preventDefault();

    const data = {
      name,
      email,
      role,
    };

    updateAdminUser({ id: params?.id, body: data });
  };

  return (
    <AdminLayout>
      <ReactMetaData title={"Update User"} />
      <div>
        <div className="row wrapper">
          <div className="col-10 col-lg-8">
            <form className="shadow-lg" onSubmit={submitHandler}>
              <h2 className="mb-4">Update User</h2>

              <div className="mb-3">
                <label htmlFor="name_field" className="form-label">
                  Name
                </label>
                <input
                  type="name"
                  id="name_field"
                  className="form-control"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email_field" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email_field"
                  className="form-control"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="role_field" className="form-label">
                  Role
                </label>
                <select
                  id="role_field"
                  className="form-select"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn update-btn w-100 py-2"
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Update"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UpdateUser;
