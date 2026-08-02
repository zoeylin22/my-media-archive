import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const { signIn, signUp } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const result = isLogin
      ? await signIn(email, password)
      : await signUp(email, password);

    if (result.error) {
      alert(result.error.message);
    } else {
      alert(isLogin ? "登入成功！" : "註冊成功！");
    }
  }

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "80px auto",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <h1>{isLogin ? "登入" : "註冊"}</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isLogin ? "登入" : "註冊"}
        </button>
      </form>

      <button
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin
          ? "沒有帳號？註冊"
          : "已有帳號？登入"}
      </button>
    </div>
  );
}

export default Login;