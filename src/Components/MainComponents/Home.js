import React, { useContext } from 'react'
import Navbar from '../HomeComponents/Navbar'
import LogoutConfirmation from '../HomeComponents/NavbarComponents/TopLeftNavbar/ProfileItems/LogoutConfirmation'
import TogoContext from '../../Context/TogoContext'
import MiddleNavbarContext from '../../Context/TopMiddleNavbarContext/MiddleNavbarContext'
import Hzbrl from './HomeItems/Hzbrl/Hzbrl'
import Reels from './HomeItems/Reels/Reels'
import Market from './HomeItems/Market/Market'
import Work from './HomeItems/Work/Work'

const Home = () => {
  const context = useContext(TogoContext);
  const { activeProfRef } = useContext(MiddleNavbarContext);
  const { confLogout } = context;
  return (
    <div>
      <Navbar />
      {confLogout && <LogoutConfirmation />}
      {
        activeProfRef === "hzbrl"
        && <Hzbrl/>
      }
      {
        activeProfRef === "reels"
        && <Reels/>
      }
      {
        activeProfRef === "market"
        && <Market/>
      }
      {
        activeProfRef === "work"
        && <Work/>
      }
    </div>
  )
}

export default Home
