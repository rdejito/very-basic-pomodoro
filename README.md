# Pomodoro Timer (No AI used)

Description: A very simple pomodoro timer created with React + Vite + other packages.

### Features: 
  - Play (with sound at start)
  - Pause (will pause the sound)
  - Settings 
    - Two sliders for Work and Break

### Want to try?
  - Clone in it your local
  - After cloning, run `npm install --legacy-peer-deps` since it has deps not supported with some packages.
  - And then, run `npm run dev`.

### File Structure
```
  src
    |--assets  
    |--components 
        |--Timer.jsx
        |--Settings.jsx
        |--...
    |--context
        |--SettinsContext.jsx
    |--styles
        |--index.css
        |--slider.css
    |--App.jsx
    |--main.jsx
```

### Nice to haves/implement but currently lacking the capacity to:
  - Tasks/Session
  - Button for Work/Break
  - Customize SFX

### Additional Notes:  
Linting has been quite messy here since I want to try `biome` but I missed `eslint` halfway or maybe it is a skill issue:
Scripts:
```json
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "format": "biome format --write .",
  "lint": "biome lint --write .",
  "check": "biome check .",
  "check:fix": "biome check --write .",
  "knip": "knip",
  "prepare": "husky"
```

---
_I appreciate any suggestion or any thoughts you can give as it will also help me grow my foundation as student developer._🙇‍♂️👨‍💻