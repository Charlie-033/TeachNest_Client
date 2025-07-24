import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaUserShield } from "react-icons/fa";
import Loading from "../../../Components/UI/Loading";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  // Fetch users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users", search],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?search=${search}`);
      return res.data;
    },
  });

  // Make Admin Mutation
  const makeAdminMutation = useMutation({
    mutationFn: async (email) => {
      await axiosSecure.patch(`/users/role/${email}`, {
        role: "admin",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      Swal.fire("Success 🎉", "User is now an admin!", "success");
    },
    onError: () => {
      Swal.fire("Error ❌", "Could not update user role.", "error");
    },
  });

  //   Handle make admin
  const handleMakeAdmin = async (email) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to make this user an admin?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, make admin",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      makeAdminMutation.mutate(email);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name or email"
        className="input input-bordered w-full max-w-md mb-4 border-2"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="border-b">
            <tr>
              <th>#</th>
              <th>User Image</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Make Admin</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, idx) => (
              <tr key={user._id}>
                <td>{idx + 1}</td>
                <td>
                  <img
                    src={user.image}
                    alt="User"
                    className="w-10 h-10 rounded-full"
                  />
                </td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  {user.role === "admin" ? (
                    <button className="btn btn-disabled btn-sm">
                      <FaUserShield className="mr-1" />
                      Admin
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => handleMakeAdmin(user.email)}
                    >
                      <FaUserShield className="mr-1" />
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isLoading && <Loading />}
      </div>
    </div>
  );
};

export default ManageUsers;
