import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TopSpots from './TopSpots';
import './App.css';

import sdBgImg from './assets/images/slideshow/sd-bg.jpg';
import downtownImg from './assets/images/slideshow/sd-downtown.jpg';
import laJollaImg from './assets/images/slideshow/sd-la-jolla.jpg';
import palmImg from './assets/images/slideshow/sd-palm.jpg';
import casaImg from './assets/images/slideshow/sd-casa.jpg';
import beachOneImg from './assets/images/slideshow/sd-beach-1.jpg';
import beachTwoImg from './assets/images/slideshow/sd-beach-2.jpg';
import beachThreeImg from './assets/images/slideshow/sd-beach-3.jpg';
import coastOneImg from './assets/images/slideshow/sd-coast-1.jpg';
import coastTwoImg from './assets/images/slideshow/sd-coast-2.jpg';
import coastThreeImg from './assets/images/slideshow/sd-coast-3.jpg';
import coastFourImg from './assets/images/slideshow/sd-coast-4.jpg';
import coastFiveImg from './assets/images/slideshow/sd-coast-5.jpg';
import coastSixImg from './assets/images/slideshow/sd-coast-6.jpg';
import coastSevenImg from './assets/images/slideshow/sd-coast-7.jpg';
import coastEightImg from './assets/images/slideshow/sd-coast-8.jpg';

const galleryImages = [
  sdBgImg,
  downtownImg,
  laJollaImg,
  palmImg,
  casaImg,
  beachOneImg,
  beachTwoImg,
  beachThreeImg,
  coastOneImg,
  coastTwoImg,
  coastThreeImg,
  coastFourImg,
  coastFiveImg,
  coastSixImg,
  coastSevenImg,
  coastEightImg,
];

const App = () => {
  const [topspots, setTopspots] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
useEffect(() => {
  axios
    .get('https://ccc.helloworldbox.com/items/top_spots')
    .then((response) => setTopspots(response.data.data));
}, []);
 useEffect(() => {
  if (!navigator.geolocation) {
    return;
  }

  navigator.geolocation.getCurrentPosition((position) => {
    setUserLocation({
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    });
  });
}, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((currentIndex) =>
        currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="container app-container">
      <h1>San Diego Top Spots</h1>
      <p>A list of the top 30 places to see in San Diego, California.</p>

      <div className="slideshow-frame mb-4">
        <img
          src={galleryImages[currentImageIndex]}
          alt="San Diego slideshow"
          className="slideshow-image"
        />
      </div>

      <TopSpots spots={topspots} userLocation={userLocation} />
    </div>
  );
};

export default App;