import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import LoginForm from "../components/forms/LoginForm";
import RegisterForm from "../components/forms/RegisterForm";
import AddForm from "../components/forms/AddForm";
import AddProduct from "../components/forms/AddProduct";
import Welcome from "../components/welcome";
import AllProduct from "../components/AllProduct";

const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showLogout, setShowLogOut] = useState(false);
  const [showFirmTitle, setshowFirmTitle] = useState(true);

  useState(() => {
    const loginToken = localStorage.getItem("loginToken");

    if (loginToken) {
      setShowLogOut(true);
    }
  }, []);

  useEffect(() => {
    const firmName = localStorage.getItem("firmName");
    if (firmName) {
      setshowFirmTitle(false);
    }
  }, []);

  const logOutHandler = () => {
    alert("LogOut SuccessFully");
    localStorage.removeItem("loginToken");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");
    window.location.reload();
  };

  const showLoginHandler = () => {
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
  };

  const showRegisterHandler = () => {
    setShowRegister(true);
    setShowLogin(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
  };

  const showFirmHandler = () => {
    if (showLogout) {
      setShowRegister(false);
      setShowLogin(false);
      setShowFirm(true);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert("please Login");
      setShowLogin(true);
    }
  };

  const showProductHandler = () => {
    if (showLogout) {
      setShowRegister(false);
      setShowLogin(false);
      setShowFirm(false);
      setShowProduct(true);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert("please Login");
      setShowLogin(true);
    }
  };

  const showWelcomeHandler = () => {
    setShowRegister(false);
    setShowLogin(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowAllProducts(false);
    setShowWelcome(true);
  };

  const showAllProductsHandler = () => {
    if (showLogout) {
      setShowRegister(false);
      setShowLogin(false);
      setShowFirm(false);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProducts(true);
    } else {
      alert("please Login");
      setShowLogin(true);
    }
  };
  return (
    <>
      <section className="landingpage">
        <NavBar
          showLoginHandler={showLoginHandler}
          showRegisterHandler={showRegisterHandler}
          showLogout={showLogout}
          logOutHandler={logOutHandler}
        />
        <div className="collectionSection">
          <SideBar
            showFirmHandler={showFirmHandler}
            showProductHandler={showProductHandler}
            showAllProductsHandler={showAllProductsHandler}
            showFirmTitle={showFirmTitle}
          />
          {showLogin && <LoginForm showWelcomeHandler={showWelcomeHandler} />}
          {showRegister && <RegisterForm showLoginHandler={showLoginHandler} />}
          {showFirm && showLogout && <AddForm />}

          {showProduct && showLogout && <AddProduct />}

          {showWelcome && <Welcome />}
          {showAllProducts && showLogout && <AllProduct />}
        </div>
      </section>
    </>
  );
};

export default LandingPage;
