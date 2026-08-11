import React from 'react'
import VisitHero from '../components/VisitHero'
// import ServiceTimes2 from '../components/ServiceTimes2'
// import LocationMap from '../components/LocationMap'
// import WhatToExpect from '../components/WhatToExpect'
// import KidsMinistry from '../components/KidsMinistry'
import VisitFAQ from '../components/VisitFAQ'
import WelcomeTeam from '../components/WelcomeTeam'
import FirstTimerForm from '../components/FirstTimerForm'
import ContactInfo from '../components/ContactInfo'
import VisitCTA from '../components/VisitCTA'

const Visit = () => {
  return (
     <>
     <VisitHero />
     {/* <ServiceTimes2 /> */}
     {/* <LocationMap /> */}
     {/* <WhatToExpect /> */}
     {/* <KidsMinistry /> */}
     <VisitFAQ />
     <WelcomeTeam />
     <FirstTimerForm />
     <ContactInfo />
     <VisitCTA />
     
     </>
  )
}

export default Visit