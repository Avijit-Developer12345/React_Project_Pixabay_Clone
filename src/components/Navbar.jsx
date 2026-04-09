import React, { useContext } from 'react'

import PixabayContext from '../context/PixabayContext';



const Navbar = () => {

  const {fetchImageByCategory, setQuery} = useContext(PixabayContext);
  
  return (
    <>
    <div className='container text-center my-3'>
      <button onClick={()=>fetchImageByCategory("science")} type="button" className="btn btn-outline-warning mx-3">Science</button>
      <button onClick={()=>fetchImageByCategory("education")} type="button" className="btn btn-outline-light mx-3">Education</button>
      <button onClick={()=>fetchImageByCategory("health")} type="button" className="btn btn-outline-info mx-3">Health</button>
      <button onClick={()=>fetchImageByCategory("sports")} type="button" className="btn btn-outline-warning mx-3">Sports</button>
      <button onClick={()=>fetchImageByCategory("nature")} type="button" className="btn btn-outline-primary mx-3">Nature</button>
      <button onClick={()=>fetchImageByCategory("industry")} type="button" className="btn btn-outline-info mx-3">Industry</button>
      <button onClick={()=>fetchImageByCategory("transportation")} type="button" className="btn btn-outline-light mx-3">Transportation</button>
      <button onClick={()=>fetchImageByCategory("food")} type="button" className="btn btn-outline-primary mx-3">Food</button>
    </div>
    <div className="container" style={{width:"800px"}}>
    <input type="text" onChange={(e)=> setQuery(e.target.value)} className="form-control bg-dark text-light text-center"></input>

    </div>

    </>
  )
}

export default Navbar