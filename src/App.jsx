import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Ministries from './pages/Ministries'
import MinistryDetails from './pages/MinistryDetails'
import Live from './pages/Live'
import Visit from './pages/Visit'
import Footer from './components/Footer'
import Event from './pages/Event'
import Give from './pages/Give'
import Navbar from './components/Navbar'
import Sermons from "./pages/Sermons"
import SermonDetails from './pages/SermonDetails'
import Prayer from './pages/Prayer'
import BiblePlan from './pages/BiblePlan'

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/ministries' element={<Ministries />} />
        <Route path='/ministries/:slug' element={<MinistryDetails />} />
        <Route path='/sermons' element={<Sermons />} />
        <Route path='/live' element={<Live />} />
        <Route path="/visit" element={<Visit />} />
        <Route path='/events' element={<Event />} />
        <Route path='/give' element={<Give />} />
        <Route path='/prayer' element={<Prayer />} />
        <Route path='/sermons/:id' element={<SermonDetails />} />
        <Route path='/bible-plan' element={<BiblePlan />} />


      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App