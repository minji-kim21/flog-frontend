
import { useEffect, useState } from "react";
import SvgSearch1 from "../../../../commons/icons/Search1";
import "../css/ChallengeSearch.css";

export default function ChallengeSearch() {

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10); // 10px 이상 스크롤되면 scrolled 상태
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (    
        <div className={`row top-challenge-search-bar ${scrolled ? "scrolled" : ""}`}>
            <div className="col search-wrapper">
                <div className="search-fake-input">                    
                    <span className="ms-2">오늘은 어떤 도전을 해볼까요?</span>
                    <div style={{ display: "flex", alignItems: "center", color: "#070707ff", fontSize: "1.34rem" }}><SvgSearch1/></div>
                </div>
            </div>
        </div>  
    );
}
