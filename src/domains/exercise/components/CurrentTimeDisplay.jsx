import { useEffect, useState } from "react"

export default function CurrentTimeDisplay({isVisible}){

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('ko-Kr'), {
        hour: '2-digit',
        minute: '2-digit',
        // second: '2-digit', 
        hour12: false,
        timeZone: 'Asia/Seoul'
    });

    const getFormattedLocalTime = () => {
        const now = new Date();
        return now.toLocaleString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            // second: '2-digit', 
            hour12: false,
            timeZone: 'Asia/Seoul'
        });
    };

    useEffect(() => {
        setCurrentTime(getFormattedLocalTime());
        
        const intervalId = setInterval(() => {
            setCurrentTime(getFormattedLocalTime());
        }, 60000);

        return () => {
            if(intervalId){
                clearInterval(intervalId);
                console.log("인터벌 정리 시행");
            }
        }
    }, [isVisible]);

    return(
        <>
            <span>{currentTime}</span>
        </>
    )
}