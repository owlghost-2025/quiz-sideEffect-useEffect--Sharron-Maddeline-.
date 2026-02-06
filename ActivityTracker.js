import { useState, useEffect } from 'react';
import './ActivityTracker.css';

function ActivityTracker() {
    const [count, setCount] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isTracking, setIsTracking] = useState(false);

    useEffect(() => {
    console.log('Page loaded');
    }, []);


    useEffect(() => {
    console.log('Count updated');
    }, [count]);


    useEffect(() => {
    document.title = `Count: ${count}`;
    }, [count]);


    useEffect(() => {
    const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
    }, 1000);


    return () => {
        clearInterval(intervalId);
    };
    }, []);


    useEffect(() => {
    if (isTracking) {
        console.log('Tracking active');
    }}, [isTracking]);


    const handleIncreaseCount = () => {
    setCount(count + 1);
    };

    const handleToggleTracking = () => {
    setIsTracking(!isTracking);
    };

    return (
    <div className="activity-tracker">
        <h1>User Activity Tracker</h1>

        <section className="counter-section">
        <h2>Button Click Counter</h2>
        <p className="counter-display">Count: {count}</p>
        <button className="btn btn-increase" onClick={handleIncreaseCount}>
            Increase
        </button>
        </section>


        <section className="timer-section">
        <h2>Timer</h2>
        <p className="timer-display">Timer: {timer}s</p>
        <p className="timer-note">~Timer Auto Start~</p>
        </section>


        <section className="tracking-section">
        <h2>Conditional Effect - Tracking</h2>
        <p className="tracking-status">
            Tracking is: <strong>{isTracking ? 'ON' : 'OFF'}</strong>
        </p>
        <button
            className={`btn ${isTracking ? 'btn-stop' : 'btn-start'}`}
            onClick={handleToggleTracking}
        >
            {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </button>
        <p className="tracking-note">
            {isTracking
            ? 'Menyala'
            : 'Mati'}
        </p>
        </section>

            <section className="Sharron-Name">
        <h2>Sharron Maddeline</h2>
        </section>
    </div>
    );
}

export default ActivityTracker;
