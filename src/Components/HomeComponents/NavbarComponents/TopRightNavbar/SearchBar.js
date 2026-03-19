import React from 'react'

const SearchBar = (props) => {
    const { textSearch,
        textButton,
        maxWidth,
        maxHeight,
        inputWidth,
        hideBtn,
        customClassForm
    }
        = props;
    return (
        <form className={`form-inline ${customClassForm}`}
            style={{ width: maxWidth, height: maxHeight }}
        >
            <input className={`form-control mr-sm-2 ${inputWidth}`} type="search" placeholder={textSearch} aria-label="Search" />
            <button className={`btn btn-outline-success my-2 my-sm-0 ${hideBtn}`} type="submit">{textButton}</button>
        </form>
    )
}

export default SearchBar
