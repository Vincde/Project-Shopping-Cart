import { useEffect } from "react"
import { useState } from "react";
import styles from './Popup.module.css';

export default function Popup({ setPopup }){

    const [countdown, setCountdown] = useState(5);

    function handleClose(){
        setPopup((prev) => ({status: false, popupKey: prev.key + 1}));
    }
    
    useEffect(() => {

        if(countdown === 0) {
            setPopup((prev) => ({status: false, popupKey: prev.key + 1}));
            return;
        }

        const timer = setTimeout(() => {
             setCountdown((prev) => prev - 1);
        }, 1000);


        return () => clearTimeout(timer);
    },[countdown, setPopup]);


    return(
        <div className={styles.popup}>
            <button className={styles.popupButton} onClick={handleClose}>X</button>
            <p>Il prodotto è stato aggiunto al carrello!</p>
            <div className={styles.progressBar}></div>
        </div>
    )
}