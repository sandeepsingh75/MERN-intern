import React from 'react'
import {Outlet} from 'react-router-dom';
import Header from '../components/Header';

const MainLayout = () => {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
