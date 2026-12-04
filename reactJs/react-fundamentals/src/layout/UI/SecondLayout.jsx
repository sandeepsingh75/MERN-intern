import React from "react";
import Header from "../../components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../../components/Footer";
import Sidebar from "../../components/Sidebar";

const SecondLayout = () => {
  return (
    <div style={{minHeight:"100vh", display:"flex", flexDirection:"column"}}>
      <header style={{background:"green", padding:"10px", height:"5vh", display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Header />
      </header>
      <div style={{ padding:"10px", display:"flex", flex:1}}>
        <aside style= {{background:"yellow", width:"10vw"}}>
            <Sidebar />
        </aside>
        <main style={{background:"pink", flex:1}}>
          <Outlet />
        </main>
      </div>
        <footer  style={{background:"blue", padding:"10px", height:"5vh", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <Footer />
        </footer>
    </div>
  );
};

export default SecondLayout;
