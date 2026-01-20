import PropTypes from 'prop-types';

const Timer = ({ minutes, seconds }) => {
    const formatTime = (value) => value.toString().padStart(2, '0');

    return (
        <div className="timer-box inline-block">
            <div className="timer-display font-code">
                {formatTime(minutes)}:{formatTime(seconds)}
            </div>
        </div>
    );
};

Timer.propTypes = {
    minutes: PropTypes.number.isRequired,
    seconds: PropTypes.number.isRequired,
};

export default Timer;
