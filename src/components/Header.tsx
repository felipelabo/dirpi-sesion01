import React from 'react';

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
        <h1>{title}</h1>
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