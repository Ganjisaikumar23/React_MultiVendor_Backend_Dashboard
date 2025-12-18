import React from "react";

const NavBar = ({showLoginHandler,showRegisterHandler,showLogout,logOutHandler}) => {

  const firmName=localStorage.getItem('firmName')
  
  return (
    <div className="navSection">
      <div className="company">Vendor Dashboard</div>

      <div>
          { showLogout? 
          <div>   FirmName:{firmName}</div>
      
        :
        
        undefined
         }
        
      </div>
      <div className="userAuth">
        {!showLogout? 
        <><span onClick={showLoginHandler}>Login /</span>
        <span onClick={showRegisterHandler}>Register</span></>
        :
        
        <span onClick={logOutHandler}>LogOut</span>
         }

       
      </div>
    </div>
  );
};

export default NavBar;
