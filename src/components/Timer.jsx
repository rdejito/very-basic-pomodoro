import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import PauseButton from './PauseButton';
import PlayButton from './PlayButton';
import SettingsButton from './SettingsButton';
import SettingsContext from '../context/SettingsContext';
import { playSound, useSound } from 'react-sounds';
import customClickSound from '../assets/mixkit-retro-game-notification-212.wav';
import timerSound from '../assets/campfire.mp3';

function Timer() {
	const settingsInfo = useContext(SettingsContext);

	const [isPaused, setIsPaused] = useState(true);
	const [secondsLeft, setSecondsLeft] = useState(0);
	const [mode, setMode] = useState('work');

	const secondsLeftRef = useRef(0);
	const isPausedRef = useRef(true);
	const modeRef = useRef('work');

	const { play, pause } = useSound(customClickSound);
	const { play: playCustom, pause: pauseCustom} = useSound(timerSound, {
		volume: 0.5, 
		loop: true
	});

	const settingsButtonClick = (e) => {
		e.preventDefault();
		settingsInfo.setShowSettings(true);
		play();
	};

	const playButtonClick = (e) => {
		e.preventDefault();
		setIsPaused(false);
		playCustom();
	};

	const pauseButtonClick = (e) => {
		e.preventDefault();
		setIsPaused(true);
		pauseCustom();
	};

	// Keep refs synchronized with state
	useEffect(() => {
		isPausedRef.current = isPaused;
	}, [isPaused]);

	useEffect(() => {
		modeRef.current = mode;
	}, [mode]);

	const switchMode = useCallback(() => {
		const nextMode = modeRef.current === 'work' ? 'break' : 'work';
		const nextSeconds =
			(nextMode === 'work'
				? settingsInfo.workMinutes
				: settingsInfo.breakMinutes) * 60;

		modeRef.current = nextMode;
		setMode(nextMode);

		secondsLeftRef.current = nextSeconds;
		setSecondsLeft(nextSeconds);
	});

	const tick = useCallback(() => {
		secondsLeftRef.current -= 1;
		setSecondsLeft(secondsLeftRef.current);
	});

	const initTimer = useCallback(() => {
		const seconds = settingsInfo.workMinutes * 60;

		modeRef.current = 'work';
		setMode('work');

		secondsLeftRef.current = seconds;
		setSecondsLeft(seconds);
	});

	useEffect(() => {
		initTimer();

		const interval = setInterval(() => {
			if (isPausedRef.current) return;

			if (secondsLeftRef.current <= 0) {
				switchMode();
				return;
			}

			tick();
		}, 1000);

		return () => clearInterval(interval);
	}, [ settingsInfo
		// switchMode, initTimer, tick
		]);

	const totalSeconds =
		mode === 'work'
			? settingsInfo.workMinutes * 60
			: settingsInfo.breakMinutes * 60;

	const percentage = Math.round((secondsLeft / totalSeconds) * 100);

	const minutes = Math.floor(secondsLeft / 60);
	const seconds = String(secondsLeft % 60).padStart(2, '0');

	return (
		<div>
			<CircularProgressbar
				value={percentage}
				text={`${minutes}:${seconds}`}
				styles={buildStyles({
					rotation: 0,
					strokeLinecap: 'round',
					textColor: '#fff',
					pathColor: mode === 'work' ? '#f54e4e' : '#4aec8c',
					trailColor: 'rgba(255,255,255,.2)',
				})}
			/>

			<div style={{ marginTop: 20 }}>
				{isPaused ? (
					<PlayButton onClick={playButtonClick} />
				) : (
					<PauseButton onClick={pauseButtonClick} />
				)}
			</div>

			<div style={{ marginTop: 20 }}>
				<SettingsButton onClick={settingsButtonClick} />
			</div>
		</div>
	);
}

export default Timer;
