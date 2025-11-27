
interface ItemListProps {
    items: string;
    position?: number;
}

const ItemList = ({items, position}:ItemListProps) => {
    return <li className="item-list">
        {position && `${position}.`} <span>{items}</span>
    </li>;
}

export default ItemList;