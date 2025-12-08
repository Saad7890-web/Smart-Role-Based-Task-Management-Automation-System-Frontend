import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl">
          Smart Task
        </Link>
        {user && (
          <Link to="/projects" className="btn btn-ghost ml-2">
            Projects
          </Link>
        )}
      </div>
      <div className="flex-none gap-2">
        {user ? (
          <>
            <span className="mr-2">Hi, {user.username}</span>
            <button onClick={logout} className="btn btn-error btn-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
            <Link to="/signup" className="btn btn-outline btn-sm">
              Sign up
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
