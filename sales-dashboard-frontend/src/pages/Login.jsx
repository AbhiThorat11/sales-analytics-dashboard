import { useState, useEffect } from "react";
import { useLoginMutation } from "../features/auth/authApi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const isAuth = useSelector((state) => !!state.auth.token);
  const [login, { isLoading, error }] = useLoginMutation();

  useEffect(() => {
    if (isAuth) navigate("/", { replace: true });
  }, [isAuth, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    await login({ email, password });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT */}
        <div className="login-left">
          <h1 className="brand">VM Dashboard</h1>
          <p className="subtitle">Sign in to continue</p>

          <form onSubmit={submit}>
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </button>

            {error && <p className="error">Invalid credentials</p>}
          </form>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <div className="illustration">
            <span>📊</span>
            <p>Sales Analytics Platform</p>
          </div>
        </div>
      </div>
    </div>
  );
}
