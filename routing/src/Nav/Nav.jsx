import React from "react";
import './nav.css';
import { Link } from "react-router-dom";
function Nav(){
    return(
        <>
        <nav className="nav">
            <div className="logo">
                <ul>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/collage">Collage</Link>
                </ul>
            </div>

        </nav>
        </>
    )
}

export default Nav