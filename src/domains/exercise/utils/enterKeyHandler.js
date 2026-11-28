import { useCallback } from "react"

export const useEnterKeyHandler = (onEnter) => {
        const handleKeyDown = useCallback((event) => {
            if(typeof onEnter !== 'function') return;
            if(event.key === 'Enter'){
                event.preventDefault();
                onEnter();
            }
        }, [onEnter])
    return handleKeyDown;
}
