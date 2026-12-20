import React from 'react'
import './homeScreen.css'
import HomeBanner from './HomeBanner/homeBanner'
import HomeDetail from './HomeDetail/homeDetail'
import Footer from '../../components/Footer/Footer'
const HomeScreen = () => {
  return (
    <>
    <div className='HomeScreen'>
      <HomeBanner/>
      <HomeDetail/>
    
     </div>
    </>
  )
}

export default HomeScreen
