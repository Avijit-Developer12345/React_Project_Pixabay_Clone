
import React, { useEffect, useState } from "react";

import PixabayContext from "./PixabayContext";

const PixabayState = (props) =>{
  const [imageData, setImageData] = useState([]);
  const [query, setQuery] = useState("london");



  const api_key = "55370279-52fb4a7cb3d802d3c14d5d407";

  useEffect(() => {
    // fetch data from pixabay api
    const fetchData = async () => {
      const api = await fetch(`https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&per_page=100`);

      const data = await api.json()
      setImageData(data.hits);
      console.log(data.hits);
      
    }
    fetchData();
  }, [query]);

  const fetchImageByCategory = async (category) => {

    const api = await fetch(`https://pixabay.com/api/?key=${api_key}&category=${category}&image_type=photo&per_page=100`);

      const data = await api.json()
      setImageData(data.hits);
      console.log(data.hits);

  };


  return (
    <PixabayContext.Provider value={{ imageData,fetchImageByCategory, setQuery }}>
      {props.children}
    </PixabayContext.Provider>
  );
};

export default PixabayState;
