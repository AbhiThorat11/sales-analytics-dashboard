import { LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import "../styles/topbar.css";

export default function Topbar() {
  const dispatch = useDispatch();
  return (
    <div className="topbar">
      <h2>Dashboard</h2>
      <button onClick={() => dispatch(logout())}>
        <LogOut size={18} />
      </button>
    </div>
  );
}
