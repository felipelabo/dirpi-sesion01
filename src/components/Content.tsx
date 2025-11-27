import React from 'react';
import ActivityItem from './ActivityItem';
import type { ActivityItemProps } from './ActivityItem';

// Interfaz para las props del componente
interface ContentProps {}

const items:ActivityItemProps[] = [
    {
        nombreImagen: 'francisca',
        altImagen: 'Francisca',
        ultimaConexion: 'Hace una hora',
        justificacion: 'Fui a comer con amigos'
    },
    {
        nombreImagen: 'paco',
        altImagen: 'Paco',
        ultimaConexion: '10:00 am',
        justificacion: 'Leí un artículo sobre tecnología'
    },
    {
        nombreImagen: 'quica',
        altImagen: 'Quica',
        ultimaConexion: '10:00 am',
        justificacion: 'Escribí notas sobre un proyecto importante'
    },
    {
        nombreImagen: 'curro',
        altImagen: 'Curro',
        ultimaConexion: '2:21 pm',
        justificacion: 'Preparé la presentación para la reunión de mañana'
    }
];

const Content: React.FC<ContentProps> = () => {
  
  
  return (
    <div className="content">
        <div className="line"></div>
        {items.map((item, index) => (
            <ActivityItem 
                key={index}
                nombreImagen={item.nombreImagen}
                altImagen={item.altImagen}
                ultimaConexion={item.ultimaConexion}
                justificacion={item.justificacion}
            />
        ))}
    </div>
  );
};

export default Content; 