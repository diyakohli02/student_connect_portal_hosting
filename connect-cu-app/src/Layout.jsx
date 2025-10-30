import React from 'react';
import { Outlet } from 'react-router-dom';
import './index.css'; // Assuming global styles are in index.css
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
    return (
        <>
            <Header />

            <main>
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default Layout;
