import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login, clearError } from "../Store/authSlice";

export default function Login() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector(s => s.auth);

  useEffect(() => { if (token) navigate("/admin/dashboard", { replace: true }); }, [token, navigate]);
  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  const handleLogin = async e => {
    e?.preventDefault();
    if (!email.trim() || !password) return;
    const result = await dispatch(login({ email: email.trim(), password }));
    if (login.fulfilled.match(result)) navigate("/admin/dashboard", { replace: true });
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#0f1117", fontFamily: "Inter, sans-serif", padding: 16,
    }}>
      <style>{`
        .lg-inp {
          width: 100%; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05);
          padding: 11px 14px; border-radius: 10px; font-size: 14px;
          color: #fff; outline: none; font-family: inherit; box-sizing: border-box;
          transition: border-color .15s;
        }
        .lg-inp::placeholder { color: rgba(255,255,255,0.25); }
        .lg-inp:focus { border-color: #f59e0b; background: rgba(255,255,255,0.07); }
        .lg-inp:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 100px #1a1d27 inset;
          -webkit-text-fill-color: #fff;
        }
        @keyframes lgFade { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      <div style={{
        width: "100%", maxWidth: 400,
        animation: "lgFade .35s ease",
      }}>

        {/* Brand mark */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 52, height: 52, background: "#b45309", borderRadius: 14,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: 14,
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-.02em" }}>
            Lux<span style={{ color: "#f59e0b" }}>Stay</span>
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 3, letterSpacing: ".05em" }}>
            ADMIN PORTAL
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: "#161920", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: "32px 28px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#fff", margin: "0 0 4px", letterSpacing: "-.01em" }}>
            Welcome back
          </h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", margin: "0 0 24px" }}>
            Sign in to manage the hotel
          </p>

          {/* Error */}
          {error && (
            <div style={{
              display: "flex", alignItems: "flex-start", gap: 8,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171", padding: "11px 14px", borderRadius: 10, marginBottom: 18, fontSize: 13,
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, marginTop: 1 }}>
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 7 }}>
                Email
              </label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@luxstay.al" autoComplete="email" required
                className="lg-inp"
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 7 }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" autoComplete="current-password" required
                  className="lg-inp" style={{ paddingRight: 42 }}
                />
                <button
                  type="button" onClick={() => setShowPass(p => !p)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", transition: "color .15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
                >
                  {showPass ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !email || !password}
              style={{
                marginTop: 4,
                width: "100%", padding: "12px",
                background: loading || !email || !password ? "rgba(245,158,11,0.35)" : "#f59e0b",
                color: loading || !email || !password ? "rgba(255,255,255,0.4)" : "#111827",
                border: "none", borderRadius: 10,
                fontSize: 14, fontWeight: 700, cursor: loading || !email || !password ? "not-allowed" : "pointer",
                fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "background .15s",
              }}
            >
              {loading ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    style={{ animation: "spin 0.8s linear infinite" }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Signing in…
                </>
              ) : "Sign In"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.15)", marginTop: 20 }}>
          LuxStay Hotel · Tirana, Albania
        </p>
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}
