import { useState, useEffect } from "react";
import Clock from "../components/Clock";
import RegisterList from "../components/RegisterList";

const Home = () => {

    const [minutes, setMinutes] = useState<number>(new Date().getMinutes());
    const [seconds, setSeconds] = useState<number>(new Date().getSeconds());
    const [hours, setHours] = useState<number>(new Date().getHours());
    const [registers, setRegisters] = useState<string[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {

            const now = new Date();
            const newHours = now.getHours();
            const newMinutes = now.getMinutes();
            const newSeconds = now.getSeconds();
            
            setHours(prevHours => prevHours !== newHours ? newHours : prevHours);
            setMinutes(prevMinutes => prevMinutes !== newMinutes ? newMinutes : prevMinutes);
            setSeconds(prevSeconds => prevSeconds !== newSeconds ? newSeconds : prevSeconds);
        
        }, 1000); // Incrementa segundo

        return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
    }, []);

    const handleRegister = () => {
        const newRegister = `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
        setRegisters([...registers, newRegister]);
    }


    return <div className="content-app">
        <div className="content-clock content-app-item">
            <h1>Reloj Digital</h1>
            <Clock seconds={seconds} minutes={minutes} hours={hours} />
            <button 
                className="btn-register"
                onClick={()=>handleRegister()}
            >Almacena la hora</button>
        </div>
        <div className="content-register content-app-item">
            {registers.length > 0 && 
                <> 
                    <h1>Registros de Hora</h1>
                    <RegisterList items={registers} />
                </>
            }
        </div >
    </div>
}

export default Home;