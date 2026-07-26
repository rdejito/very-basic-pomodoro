import ReactSlider from 'react-slider';
import '../styles/slider.css';
import { useContext } from 'react';
import BackButton from './BackButton';
import SettingsContext from '../context/SettingsContext';

import { useSound } from 'react-sounds';
import customClickSound from '../assets/mixkit-retro-game-notification-212.wav';

function Settings() {
	const settingsInfo = useContext(SettingsContext);

	const {play} = useSound(customClickSound);

	const handleClick = (e) => {
		e.preventDefault();
		settingsInfo.setShowSettings(false);
		play();
	};

	return (
		<div style={{ textAlign: 'left' }}>
			<label id="work-slider-label">Work: {settingsInfo.workMinutes}:00</label>

			<ReactSlider
				className="slider"
				thumbClassName="thumb"
				trackClassName="track"
				value={settingsInfo.workMinutes}
				onChange={settingsInfo.setWorkMinutes}
				min={1}
				max={120}
				aria-labelledby="work-slider-label"
			/>

			<label id="break-slider-label">
				Break: {settingsInfo.breakMinutes}:00
			</label>

			<ReactSlider
				className="slider green"
				thumbClassName="thumb"
				trackClassName="track"
				value={settingsInfo.breakMinutes}
				onChange={settingsInfo.setBreakMinutes}
				min={1}
				max={120}
				aria-labelledby="break-slider-label"
			/>

			<div style={{ textAlign: 'center', marginTop: 20 }}>
				<BackButton onClick={handleClick} />
			</div>
		</div>
	);
}

export default Settings;
