// src/components/TopNavigation.js
import React, { useState } from 'react';
import mainLogo from '../../assets/newLogo3.png';
import { Link, useNavigate } from 'react-router-dom';
import '../css/TopNavigation.css'
import {useDispatch, useSelector} from 'react-redux';
import {logoutAction} from "../../redux/authSlice.js";
import usePageService from "../service/pageService.js";

export default function TopNavigation() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const pageService = usePageService();
    const authInfo = useSelector((state) => state.auth);

    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        dispatch(logoutAction());
        localStorage.removeItem("token")
        pageService.goToHome();
    }

    // function goInfo (){
    //     if (authInfo.isLoggedIn) {
    //         navigate('/mypage');
    //         return;
    //     }
    //     navigate('/');
    // }

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const menuClose = () => {
        setIsOpen(false);
    }

    const goToEditInfo = () => {
        menuClose();
        navigate('/editInfo')
    }

    const goToLogout = () => {
        menuClose();
        handleLogout();
    }

    return (
        <div className="row py-2 px-0 position-relative">
            <div className="col">
                <Link to="/">
                    <img src={mainLogo} alt="Main Logo" style={{ height: '2rem' }} />
                </Link>
            </div>
            <div className="col-auto text-end fs-5 pe-3 common-cursor">
                <i className="fa-solid fa-bars" onClick={toggleMenu}></i>
            </div>

            {isOpen && (
                <div className="common-dropdown-menu-container">
                    <div className="common-dropdown-item common-cursor" onClick={goToEditInfo}>정보 수정</div>
                    <div className="common-dropdown-item common-cursor" onClick={goToLogout}>로그아웃</div>
                </div>
            )}
        </div>
    );
}