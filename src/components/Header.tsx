import React from 'react';
import { FaTasks } from "react-icons/fa";

// Interfaz para las props del componente
interface HeaderProps {
    title?: string;
}

const Header: React.FC<HeaderProps> = ({title = "Registro de Tareas"}) => {
  
  return (
    <div className="header">
        <div className="menuIcon">
            <div className="dashTop"></div>
            <div className="dashBottom"></div>
            <div className="circle"></div>
        </div>
        <h2>{title} <FaTasks/></h2>
        <input
            type="text"
            className="searchInput"
            placeholder="Buscar ..."
        />
        <div className="fa fa-search searchIcon"></div>
    </div>
  );
};

export default Header; 