import React from 'react'
import './navbarBanner.css'
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import {Link} from 'react-router-dom';
import Product from '../../Screen/Products/Product';

const NavbarBanner = () => {

  const options = [
    { "name": "Fresh" },
    { "name": "Amazon miniT" },
    { "name": "Sell" },
    { "name": "Best Sellers" },
    { "name": "Today's Deals" },
    { "name": "Mobiles" },
    { "name": "Electronics" }, 
    { "name": "Prime" }, 
    { "name": "Customer Service" }, 
    { "name": "Fashion" }, 
    { "name": "Home & Kitchen" }
  ]

  return (
    <>
      <div className="NavbarBanner">
        <div className="LeftsideNavbarBanner">

          <div className='OptionnavBanner'>
            <MenuOutlinedIcon sx={{ fontSize: '24px' }} />
            <div className="allOptionnavBar">All</div>
          </div>
          {
          options.map((item, ind) => {
            return (
              <Link to={'/Product'} className='OptionnavBanner' key={ind}>
                <div className='allOptionnavBar'>{item.name}</div>
              </Link>
            )
          })
        }
        </div>
        <div className="RightsideNavbarBanner">
          <img src="https://f.media-amazon.com/images/G/31/img19/SiddMiniTV/26MayHero/SWM_400x391._CB557661637_.jpg" alt="amazonPrime Logo" />
        </div>
      </div>
    </>
  )
}

export default NavbarBanner








