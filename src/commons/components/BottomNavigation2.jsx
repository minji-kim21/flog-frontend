import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/BottomNavigation2.css";
import SvgPiggybank from "../icons/PiggyBank";
import SvgFood1 from "../icons/Food1";
import SvgGym1 from "../icons/Gym1";
import SvgMedal from "../icons/Medal";
import SvgCalendar1 from "../icons/Calendar1";

function BottomNavigationItem({link, children}){
    return(
        <div className="col text-center">
            <Link to={link} className="bottom-link">{children}</Link>
        </div>
    )
}

export default function BottomNavigation2(){
    const location = useLocation();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleMenuClick = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    // 메뉴 아이템들 정의 (홈 포함)
    const menuItems = [
        {
            path: '/',
            label: '홈',
            icon: <i className="fa-solid fa-house" style={{fontSize: '1.2em', color: 'white'}}></i>,
            color: 'linear-gradient(135deg, rgb(95, 167, 85) 0%, #4CAF50 100%)'
        },
        {
            path: '/accountbook',
            label: '가계부',
            icon: <SvgPiggybank width="1.2em" height="1.2em" color="white" strokeWidth="2.0"/>,
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        },
        {
            path: '/meal',
            label: '식사',
            icon: <SvgFood1 width="1.2em" height="1.2em" color="white" strokeWidth="1.5"/>,
            color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        },
        {
            path: '/exercise',
            label: '운동',
            icon: <SvgGym1 width="1.2em" height="1.2em" color="white" strokeWidth="2.0"/>,
            color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        },
        {
            path: '/goal',
            label: '챌린지',
            icon: <SvgMedal width="1.2em" height="1.2em" color="white" strokeWidth="2.0"/>,
            color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
        },
        {
            path: '/schedule',
            label: '일정',
            icon: <SvgCalendar1 width="1.2em" height="1.2em" color="white" strokeWidth="2.0"/>,
            color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        }
    ];

    return(
        <>
            {/* 오버레이 */}
            {isMenuOpen && (
                <div className="floating-overlay" onClick={() => setIsMenuOpen(false)}></div>
            )}

            {/* 플로팅 메뉴 아이템들 */}
            {menuItems.map((item, index) => (
                <div
                    key={item.path}
                    className={`floating-menu-item ${isMenuOpen ? 'open' : ''}`}
                    style={{
                        '--delay': `${index * 0.08}s`,
                        '--angle': `${-150 + (index * 60)}deg`, // -150도부터 60도씩, 중앙 정렬
                        background: item.color
                    }}
                    onClick={() => handleMenuClick(item.path)}
                >
                    {item.icon}
                    <span className="floating-menu-label">{item.label}</span>
                </div>
            ))}

            {/* 기존 하단바 + 가운데 플로팅 버튼 */}
            <div className="row fixed-bottom border-top py-2" style={{minWidth: "375px", maxWidth: "425px", margin: "0 auto", backgroundColor:"white"}}>




                {/* 가운데 플로팅 메뉴 버튼 */}
                <div className="col text-center floating-center-container">
                    <button
                        className={`floating-center-btn ${isMenuOpen ? 'open' : ''}`}
                        onClick={toggleMenu}
                    >
                        {isMenuOpen ? (
                            <i className="fa-solid fa-times"></i>
                        ) : (
                            <i className="fa-solid fa-th-large"></i>
                        )}
                    </button>
                </div>


            </div>
        </>
    )
}