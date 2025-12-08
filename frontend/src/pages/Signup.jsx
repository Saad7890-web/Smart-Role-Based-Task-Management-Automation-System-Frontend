import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roleId, setRoleId] = useState(3);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await signup({ username, email, password, role_id: roleId });
      alert("Signup successful. Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 card bg-base-100 shadow p-6">
      <h2 className="text-xl mb-4 font-bold">Signup</h2>
      <form onSubmit={handle} className="space-y-3">
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="input input-bordered w-full"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input input-bordered w-full"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          className="input input-bordered w-full"
        />
        <select
          value={roleId}
          onChange={(e) => setRoleId(+e.target.value)}
          className="select select-bordered w-full"
        >
          <option value={3}>Employee</option>
          <option value={2}>Manager</option>
          <option value={1}>Admin</option>
        </select>
        <button className="btn btn-success w-full">Sign up</button>
      </form>
    </div>
  );
}
