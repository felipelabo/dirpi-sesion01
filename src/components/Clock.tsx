import Numbers from "./Numbers";

interface ClockProps {
    seconds: number;
    minutes: number;
    hours: number;
}

const Clock = ({seconds,minutes,hours}:ClockProps) => {
    return <div className="clock">
        <Numbers number={hours} />
        :
        <Numbers number={minutes} />
        :
        <Numbers number={seconds} />
    </div>;
}

export default Clock;