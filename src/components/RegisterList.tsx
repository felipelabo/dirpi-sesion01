import ItemList from "./ItemList";

export interface RegisterListProps {
    items: string[];
}

const RegisterList = ({items}:RegisterListProps) => {
    return <ul className="register-list">
        {items.map((item,index) => <ItemList key={index} position={index+1} items={item} />)}
    </ul>;
}

export default RegisterList;