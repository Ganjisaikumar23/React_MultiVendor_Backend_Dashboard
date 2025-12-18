import React, { useState } from "react";
import { API_URL } from "../../data/ApiPath";

const LoginForm = ({ showWelcomeHandler }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const responce = await fetch(`${API_URL}/vendor/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await responce.json();
      console.log("data", data);

      console.log("token", data.token);

      if (responce.ok) {
        console.log(data);
        alert("vendor Login successfully");
        localStorage.setItem("loginToken", data.token);

        setEmail("");
        setPassword("");
        showWelcomeHandler();
      }
      const vendorId = data.vendorId;

      console.log("vendorId", vendorId);

      const vendorResponce = await fetch(
        `${API_URL}/vendor/single-vendor/${vendorId}`
      );

      const vendorData = await vendorResponce.json();

      if (vendorResponce.ok) {
        const vendorFirmId = vendorData.vendorFirmId;
        const vendorFirmName=vendorData.vendor.firm[0].firmName
        console.log("vendorFirmId", vendorFirmId);
        console.log("firmName",vendorFirmName)
        localStorage.setItem("firmId",vendorFirmId)
        localStorage.setItem('firmName',vendorFirmName)

       
      }
       window.location.reload()
    } catch (error) {
      console.error("Login failed", error);
      setError(error);
    }
  };
  return (
    <div className="loginSection">
      <form action="" className="authForm" onSubmit={handleSubmit}>
        <h3>Vendor Login</h3>
        <label htmlFor="">Email</label>
        <input
          type="text"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          placeholder="Enter Your Email"
        />{" "}
        <br />
        <label htmlFor="">Password</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          placeholder="Enter Your Password"
        />{" "}
        <br />
        <div className="btnSubmit">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
