import { Link, useLocation } from "react-router-dom"
import "../css/BottomNavigation.css";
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

export default function BottomNavigation(){
    const location = useLocation();
    return(
        <>
            <div className="row fixed-bottom py-1" style={{
                minWidth: "375px",
                maxWidth: "425px",
                margin: "0 auto",
                backgroundColor:"white",
                boxShadow: "0 -2px 8px rgba(0, 0, 0, 0.1)"
            }}>
                <BottomNavigationItem link="/accountbook">
                    <div className="row">
                        <div className="col" style={{fontSize: "1.1em"}}>
                            <SvgPiggybank width="1.5em" height="1.5em"
                                          color={location.pathname.startsWith("/accountbook") ? 'rgb(0, 0, 0)' : 'rgb(105, 105, 105)'}
                                          strokeWidth={location.pathname.startsWith("/accountbook") ? '2.0' : '1.5'}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col"
                             style={{fontSize: "0.7em", fontWeight: location.pathname.startsWith("/accountbook") ? 'bold' : 'normal'}}>가계부</div>
                    </div>
                </BottomNavigationItem>

                <BottomNavigationItem link="/meal">
                    <div className="row">
                        <div className="col" style={{fontSize: "1.1em"}}>
                            <SvgFood1 width="1.5em" height="1.5em"
                                      color={location.pathname.startsWith("/meal") ? 'rgb(0, 0, 0)' : 'rgb(105, 105, 105)'}
                                      strokeWidth={location.pathname.startsWith("/meal") ? '1.5' : '1.0'}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col"
                             style={{fontSize: "0.7em", fontWeight: location.pathname.startsWith("/meal") ? 'bold' : 'normal'}}>식사</div>
                    </div>
                </BottomNavigationItem>

                <BottomNavigationItem link="/exercise">
                    <div className="row">
                        <div className="col" style={{fontSize: "1.1em"}}>
                            <SvgGym1 width="1.5em" height="1.5em"
                                     color={location.pathname.startsWith("/exercise") ? 'rgb(0, 0, 0)' : 'rgb(105, 105, 105)'}
                                     strokeWidth={location.pathname.startsWith("/exercise") ? '2.0' : '1.5'}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col"
                             style={{fontSize: "0.7em", fontWeight: location.pathname.startsWith("/exercise") ? 'bold' : 'normal'}}>운동</div>
                    </div>
                </BottomNavigationItem>

                <BottomNavigationItem link="/goal">
                    <div className="row">
                        <div className="col" style={{fontSize: "1.1em"}}>
                            <SvgMedal width="1.5em" height="1.5em"
                                      color={location.pathname.startsWith("/goal") ? 'rgb(0, 0, 0)' : 'rgb(105, 105, 105)'}
                                      strokeWidth={location.pathname.startsWith("/goal") ? '2.0' : '1.5'}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col"
                             style={{fontSize: "0.7em", fontWeight: location.pathname.startsWith("/goal") ? 'bold' : 'normal'}}>챌린지</div>
                    </div>
                </BottomNavigationItem>

                <BottomNavigationItem link="/schedule">
                    <div className="row">
                        <div className="col" style={{fontSize: "1.1em"}}>
                            <SvgCalendar1 width="1.5em" height="1.5em"
                                          color={location.pathname.startsWith("/schedule") ? 'rgb(0, 0, 0)' : 'rgb(105, 105, 105)'}
                                          strokeWidth={location.pathname.startsWith("/schedule") ? '2.0' : '1.5'}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col"
                             style={{fontSize: "0.7em", fontWeight: location.pathname.startsWith("/schedule") ? 'bold' : 'normal'}}>일정</div>
                    </div>
                </BottomNavigationItem>
            </div>
        </>
    )
}