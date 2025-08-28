import "./login.css";
import { Link } from "react-router-dom";
import { useState } from "react";
//import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function Login() {
  const [loginData, setLoginData] = useState({
    userId: "",
    password: "",
  });
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handlelogin = async (e) => {
    console.log("Login successful");
    setError("");
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: loginData.userId,
          password: loginData.password,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setResponse(
          `Access granted. Welcome, Cadet ${loginData.userId}. Redirecting...`
        );
        setTimeout(() => {
          window.location.href = `/MyPage/${loginData.userId}`;
        }, 2000);
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during login:", error);
      setError("Login failed. Please try again.");
    }
  };
  return (
    <div className="login-page">
      <div className="login-left"></div>
      <div className="login-right">
        <h2>Welcome </h2>
        <input
          type="text"
          name="userId"
          placeholder="UserName"
          value={loginData.userId}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={loginData.password}
          onChange={handleChange}
        />
        <div className="login-texts">
          <a href="./login" className="login-text">
            remember me
          </a>
          <a href="./" className="login-text">
            forgot password?
          </a>
        </div>
        <Link
          to={`/MyPage/${loginData.userId}`}
          className="page"
          onClick={handlelogin}
        >
          Login
        </Link>
      </div>

      {error && <p className="error">{error}</p>}
      {response && <p className="response">Response: {response.userID}</p>}
    </div>
  );
}

export default Login;
/*   <DotLottieReact
      src="https://lottie.host/a6619f9e-f609-4c2c-ae2f-81f825d10d58/sEZ2oI41rs.lottie"
      loop
      autoplay
    /> */
