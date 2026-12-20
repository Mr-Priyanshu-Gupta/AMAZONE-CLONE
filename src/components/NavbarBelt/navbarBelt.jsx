import React from 'react'
import './navbarBelt.css';
import amazonLogo from '../../assets/amazonLogo.png';
import india from '../../assets/india.png';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link } from 'react-router-dom';

import { useSelector, useDispatch } from 'react-redux';

const NavbarBelt = () => {

    const cartItems = useSelector((state) => state.cart.items);


  return (
    <div className='navebarBelt'>
      {/* -----------------------leftnavbar-(logo,location)-------------------- */}
      <div className='leftNavBelt'>
        {/* -----------------------AMAZONE-LOGO------------------------ */}
        <Link to={'/'} className='leftNavbeltLogo'>
          <img className='amazoneLogoNavbar' src={amazonLogo} alt="amazome Logo" />
          <span className='navbar_inLogo'>.in</span>
        </Link>
        {/* -----------------------AMAZONE-LOGO-END-------------------- */}
        <div className='navbarBeltLocation'>
          <div className='navbarBeltLocationImg'>
            <LocationOnOutlinedIcon className='navbarBeltLocationImgIcon' sx={{ fontSize: "22px" }} />
          </div>
          <div className='navbarBeltLocationPlace'>
            <div className='navbarBeltLocationPlaceTop'>Delivering to Aligarh 202001</div>
            <div className='navbarBeltLocationPlaceBottom'>Update Location</div>
          </div>
        </div>
      </div>
      {/* -----------------------leftnavbar-END-------------------- */}

      {/* -----------------------centernavbar-( )-------------------- */}
      <div className='navbarBeltSearchBox'>
        <div className='navbarBeltSearchDiv'>
          <div className='navbarBeltSearchBoxAll'>
            <div className='navbarBeltSearchBoxText'>All</div>
            <ArrowDropDownOutlinedIcon sx={{ fontSize: "20px" }} />
          </div>

          <input type="text" className='navbarBeltInputSearchBox' placeholder='Search Amazon.in ' />

          <div className='SearchIconNavbarBelt'>
            <SearchIcon className='navbarBeltSearchIcon' sx={{ fontSize: "26px" }} />
          </div>


        </div>
      </div>
      {/* -----------------------centernavbar-END-------------------- */}
      <div className='rightNavBelt'>
        <div className='indianflagcode'>
          <img src={india} className='indianFlag' />
          <div className='indaicodenavebarbelt'>EN <ArrowDropDownOutlinedIcon sx={{ fontSize: 16, marginTop: 1, marginLeft: -0.4 }} className='indiacodenavebarbeltdrop' /></div>
        </div>
        <div className='hellosihinNavbarbelt'>
          <div className='helloTopNavbarbelt'>Hello, User</div>
          <div className='indiacodenavebarBelt'>Accounts & List </div>
        </div>

        <div className='hellosihinNavbarbelt'>
          <div className='helloTopNavbarbelt'>Return</div>
          <div className='indiacodenavebarBelt'>& Orders</div>
        </div>

        <Link to={'/Cart'} className='hellosihinNavbarbelt'>
          <span className='cartelnumbernvbarbell'>{cartItems.length}</span>
          <div className='helloTopNavbarbelt'><ShoppingCartOutlinedIcon /><span className='cartell'>Cart</span></div>

        </Link>


      </div>
    </div>
  )
}

export default NavbarBelt
