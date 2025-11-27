
export interface ActivityItemProps{
    justificacion: string;
    ultimaConexion: string;
    nombreImagen: string;
    altImagen: string;
}

const ActivityItem = (
    {justificacion,
    ultimaConexion,
    nombreImagen,
    altImagen
    }:ActivityItemProps) => {
    return <div className="item">
            <div className="avatar">
                <img
                alt={altImagen}
                src={`/images/${nombreImagen}.jpg`}
                />
            </div>
            <span className="time">{ultimaConexion}</span>
            <p>{justificacion}</p>
        </div>;
};

export default ActivityItem;