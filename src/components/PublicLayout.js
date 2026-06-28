import React,{useEffect,useState} from 'react'
import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

import {useLocation } from 'react-router-dom';


const PublicLayout=({children})=>{ 
    const location = useLocation();
    const navigate = useNavigate();
    const {user,logout}=useAuth();
    const handleLogout = () =>{
        logout();
        navigate("/login")
    }
    return (
        <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
                <Link className="navbar-brand fw-bold" to="#">url_shortner</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname==="/" ? "active-nav-link":""}`}  to="/home"> Home</Link>
                        </li>
                       
                            {!user ? (
                                <>
                                <li className="nav-item">
                                    <Link className={`nav-link ${location.pathname==="/register_user" ? "active-nav-link":""}`}  to="/register" >
                                    Sign Up
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className={`nav-link ${location.pathname==="/login" ? "active-nav-link":""}`}  to="/login" >
                                    Login
                                    </Link>
                                </li>
                            
                                 </>
                             )
                            :(                       
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle text-capitalize" id="navbarDropdown" role="button" data-bs-toggle="dropdown" >
                            {user}
                            </a>
                           <ul className="dropdown-menu" >

                            <li><Link class={`dropdown-item ${location.pathname==="/change_password" ? "active-dropdown-item":""}`} to="/change_password">
                                 change password
                                </Link>
                            </li>
                             <li><hr class="dropdown-divider"></hr></li>
                             <li><button class="dropdown-item" onClick={handleLogout}>Logout</button></li>
                            </ul>
                        </li>
                )}
            </ul>

    </div>
  </div>
</nav>
    
    <div className="container mt-4">{children}</div>
</div>

    );
};
export default PublicLayout;

