import { useCallback } from "react"

export default function useDateFormat(){

    const formatDate = useCallback((dateString) => {
        if(!dateString) return '';

        const date = new Date(dateString);
        const today = new Date;

        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        if(year !== today.getFullYear()){
            return `${year}년 ${month}월 ${day}일`;
        } else {
            return `${month}월 ${day}일`;
        }
    }, []);

    return { formatDate };
}