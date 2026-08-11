import React from 'react'
import AboutHero from '../components/About/AboutHero'
import MissionVission from '../components/About/MissionVission'
// import OurStory from '../components/About/OurStory'
import MeetPastor from '../components/About/MeetPastor'
import Belief from '../components/About/Belief'

const About = () => {
  return (
    <div>
      <AboutHero />
      <Belief />
       <MissionVission />
        <MeetPastor />
      {/* <OurStory /> */}
      
    </div>
  )
}

export default About