import { useState } from 'react'
import './App.css'

import HomeScreen      from './components/HomeScreen'
import RandomButton    from './components/RandomButton'
import GameMenu        from './components/GameMenu'

import PolkaDots       from './games/PolkaDots/PolkaDots'
import DumbGame        from './games/DumbGame/DumbGame'
import RiggedRPS       from './games/RiggedRPS/RiggedRPS'
import CatBounce       from './games/CatBounce/CatBounce'
import Something       from './games/Something/Something'
import RainEffect      from './games/RainEffect/RainEffect'
import InfiniteCaptcha from './games/InfiniteCaptcha/InfiniteCaptcha'
import Fox             from './games/Fox/Fox'
import InterviewSim    from './games/InterviewSim/InterviewSim'
import EndlessKLH      from './games/EndlessKLH/EndlessKLH'
import Placeholder     from './games/Placeholder'
import Endgame from './games/Endgame/Endgame'
import Tenzies from './games/Tenzies/Tenzies'
import GhostEscape from './games/GhostEscape/GhostEscape'
import IframeGame from './games/IframeGame'

const GAMES = [
  { id: 1,  name: 'Polka Dots',                component: <PolkaDots /> },
  { id: 2,  name: "World's Dumbest Game",       component: <DumbGame /> },
  { id: 3,  name: 'Rigged Rock Paper Scissors', component: <RiggedRPS /> },
  { id: 4,  name: 'Cat Bounce',                 component: <CatBounce /> },
  { id: 5,  name: 'Something',                  component: <Something /> },
  { id: 6,  name: 'Rain Effect',                component: <RainEffect /> },
  { id: 7,  name: 'Infinite CAPTCHA',           component: <InfiniteCaptcha /> },
  { id: 8,  name: 'Fox',                        component: <Fox /> },
  { id: 9,  name: 'Interview Simulator',        component: <InterviewSim /> },
  { id: 10, name: 'Endless KLH',                component: <EndlessKLH /> },
  { id: 11, name: 'Tenzies', component: <Tenzies /> },
  { id: 12, name: 'Endgame',      component: <Endgame /> },
  { id: 13, name: 'Ghost Escape', component: <GhostEscape /> },
  { id: 14, name: 'Number Guessing',           component: <IframeGame src="/embedded-games/game1.html" title="Number Guessing" /> },
  { id: 15, name: 'Memory Game',               component: <IframeGame src="/embedded-games/game2.html" title="Memory Game" /> },
  { id: 16, name: 'Dice Battle',               component: <IframeGame src="/embedded-games/game3.html" title="Dice Battle" /> },
  { id: 17, name: 'Number Ladder',             component: <IframeGame src="/embedded-games/game4.html" title="Number Ladder" /> },
  { id: 18, name: 'Password Cracker',          component: <IframeGame src="/embedded-games/game5.html" title="Password Cracker" /> },
  { id: 19, name: 'Alphabet Speed Tracker',    component: <IframeGame src="/embedded-games/game6.html" title="Alphabet Speed Tracker" /> },
  { id: 20, name: 'Coin Toss',                 component: <IframeGame src="/embedded-games/game7.html" title="Coin Toss" /> },
  { id: 21, name: 'Completely Useless Dice',   component: <IframeGame src="/embedded-games/game8.html" title="Completely Useless Dice" /> },
  { id: 22, name: 'Luck Meter',                component: <IframeGame src="/embedded-games/game9.html" title="Luck Meter" /> },
  { id: 23, name: 'Mystery Box',               component: <IframeGame src="/embedded-games/game10.html" title="Mystery Box" /> },
  { id: 24, name: 'Daddy Jokes',               component: <IframeGame src="/embedded-games/game11.html" title="Daddy Jokes" /> },
  { id: 25, name: 'Rock Appreciation Simulator', component: <IframeGame src="/embedded-games/game12.html" title="Rock Appreciation Simulator" /> },
  { id: 26, name: 'Excuse Generator',          component: <IframeGame src="/embedded-games/game13.html" title="Excuse Generator" /> },
  { id: 27, name: 'Useless Fact Generator',    component: <IframeGame src="/embedded-games/game14.html" title="Useless Fact Generator" /> },
  { id: 28, name: 'AI That Gives Bad Ideas',   component: <IframeGame src="/embedded-games/game15.html" title="AI That Gives Bad Ideas" /> },
  { id: 29, name: 'Fake IQ Test',              component: <IframeGame src="/embedded-games/game16.html" title="Fake IQ Test" /> },
  { id: 30, name: 'Fake Personality Test',     component: <IframeGame src="/embedded-games/game17.html" title="Fake Personality Test" /> },
  { id: 31, name: 'The Slow Button',           component: <IframeGame src="/embedded-games/game18.html" title="The Slow Button" /> },
  { id: 32, name: 'Button That Does Nothing',  component: <IframeGame src="/embedded-games/game19.html" title="Button That Does Nothing" /> },
  { id: 33, name: 'Slow Internet Simulator',   component: <IframeGame src="/embedded-games/game20.html" title="Slow Internet Simulator" /> },
]

function getRandomIndex(currentIndex) {
  if (GAMES.length === 1) return 0
  let next
  do { next = Math.floor(Math.random() * GAMES.length) }
  while (next === currentIndex)
  return next
}

function App() {
  const [currentGame, setCurrentGame] = useState(null)

  function loadRandomGame()    { setCurrentGame(getRandomIndex(currentGame)) }
  function loadSpecificGame(i) { setCurrentGame(i) }

  if (currentGame === null) {
    return (
      <>
        <HomeScreen onPlay={loadRandomGame} />
        <GameMenu games={GAMES} currentGame={currentGame} onSelect={loadSpecificGame} />
      </>
    )
  }

  return (
    <div className="game-wrapper">
      <RandomButton onRandom={loadRandomGame} />
      <GameMenu games={GAMES} currentGame={currentGame} onSelect={loadSpecificGame} />
      {GAMES[currentGame].component}
    </div>
  )
}

export default App