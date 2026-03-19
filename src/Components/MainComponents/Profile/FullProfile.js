import React from 'react'
import TopSide from './ItemsOfProfile/UpperSection/Items/TopSide'
import BottomSide from './ItemsOfProfile/UpperSection/Items/BottomSide'

const FullProfile = () => {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <TopSide />
                </div>
                <div className='col-12'>
                    <BottomSide />
                </div>
            </div>
        </div>
    )
}

export default FullProfile
