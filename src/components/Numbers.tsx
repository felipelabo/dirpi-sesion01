
const Numbers = ({number}:{number:number}) => {
    return <div className="clock-number">
        <p>{String(number).padStart(2,"0")}</p>
    </div>;
};

export default Numbers;