
import './App.css'

import Navbar from './components/Navbar'
import ShootingStars from './components/Shootingstar'
import Snowfall from './components/Snowfall'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import Wonderland from './sections/Wonderland'
import Traditions from './sections/Traditions'
import Delights from './sections/Delights'
import Countdown from './sections/Countdown'
import AroundWorld from './sections/AroundWorld'
import ChristmasStory from './sections/ChristmasStory'
import Gifts from './sections/Gifts'
import ChristmasQuiz from './sections/ChristmasQuiz'
import Wishes from './sections/Wishes'

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <Wonderland />

      <Traditions />
      <Delights />
      <Countdown />
      <AroundWorld />
      <ChristmasStory />
      <Gifts />
      <ChristmasQuiz />
      <Wishes />

      <Footer />

      {/* Global decorative effects */}
      <Snowfall />
      <ShootingStars />
    </>
  )
}

export default App
