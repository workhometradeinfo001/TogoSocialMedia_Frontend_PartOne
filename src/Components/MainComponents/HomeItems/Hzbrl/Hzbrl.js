import React from 'react'
import SearchBar from '../../../HomeComponents/NavbarComponents/TopRightNavbar/SearchBar'
import NewsFeedModel from './Items/NewsFeedModel'

const Hzbrl = () => {
    return (
        <div className='fluid-container'>
            <div className='container d-flex flex-column align-items-center'>
                <SearchBar
                    textSearch={" \uD83D\uDD0D Search News feed..."}
                    textButton={<i className="fa-solid fa-magnifying-glass"></i>}
                    maxWidth="600px"
                    maxHeight="auto"
                    inputWidth={"w-100 border border-2 text-center ps-0 pe-0 me-0"}
                    hideBtn={"d-none"}
                    customClassForm={"mt-4 ps-0 pe-0"}
                />
                <NewsFeedModel/>
            </div>
        </div>
    )
}

export default Hzbrl
