import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const MainLayout = () => {
  return (
    <div style={{minHeight:"100vh", display:"flex", flexDirection:"column"}}>
      <header style={{ padding:"10px", height:"5vh", display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Header />
      </header>
      <main style={{background:"", padding:"10px", display:"flex", flex:1}}>
        <Outlet />
      </main>
      <footer style={{background:"blue", padding:"10px", height:"5vh", display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Footer />
      </footer>
    </div>
  );
};

export default MainLayout;
