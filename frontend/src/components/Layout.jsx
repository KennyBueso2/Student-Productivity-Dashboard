import Header from "./Header";
import Navigation from "./Navigation";
import { Outlet } from "react-router-dom";
import "../styles/Layout.css";

function Layout() {
    return (
        <div className="app-layout">
            <Header />
            <Navigation />

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;