import React from 'react'
import './homeBanner.css'
import homeBannerItemProduct from '../../../homeProduct.json';

const HomeBanner = () => {
    return (
        <>
            <div className='homeBanner'>
                <img className='homeBannerImg' src="https://images-eu.ssl-images-amazon.com/images/G/31/LEO/AugART25/KV_PC2xnew._CB805026224_.jpg" alt="" />
            </div>
            <div className='grayBackgroundHomeBanner'></div>


            <div className='HomeBannerItemDiv'>

                {
                    homeBannerItemProduct.product.map((item, ind) => {
                        return (

                            <div className='HomeBannerItemDivCard'>
                                <div className='HomeBannerItemDivCardTitle'>{item.itemTitle}</div>
                                <div className='imgHomeBannerItemDivCard'>

                                    {
                                        item.imgs.map((it, ind )=> {
                                            return (

                                                <div className='imgBannerHomeDiv'>
                                                    <img className='imgBannerHomeDivimg' src={it} />
                                                    <div className='imgBannerHomeDivimgName'>Kitchen essentials</div>
                                                </div>

                                            );
                                        })
                                    }




                                </div>


                                <div className='seeMoreHomeBanner'>SeeMore</div>
                            </div>

                        );
                    })
                }



            </div>
        </>
    )
}

export default HomeBanner
