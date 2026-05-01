import HoverInfo from "./HoverInfo";
const TopSpot = ({ name, description, location, userLocation }) => {
  const mapsUrl = `https://maps.google.com/?q=${location[0]},${location[1]}`;

  const calculateDistance = () => {
    if (!userLocation) {
      return null;
    }

    const earthRadiusMiles = 3958.8;

    const userLat = userLocation.latitude;
    const userLon = userLocation.longitude;
    const spotLat = location[0];
    const spotLon = location[1];

    const latDifference = ((spotLat - userLat) * Math.PI) / 180;//convert degrees to radians
    const lonDifference = ((spotLon - userLon) * Math.PI) / 180;
// below is the haversine formula to calculate distance between two points on a sphere
    const a =// it calculates distance between two lat/long on a round Earth, we would not need it if Earth were flat :)
      Math.sin(latDifference / 2) * Math.sin(latDifference / 2) +
      Math.cos((userLat * Math.PI) / 180) *
        Math.cos((spotLat * Math.PI) / 180) *
        Math.sin(lonDifference / 2) *
        Math.sin(lonDifference / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return (earthRadiusMiles * c).toFixed(1);
  };

  const distance = calculateDistance();

  return (
    <div data-testid="topspot" className="card mb-3">
      <div className="card-body">
        <h4 className="card-title">{name}</h4>
        <p className="card-text">{description}</p>
        <HoverInfo>
            Click the map button to explote this spot in San Diego.
        </HoverInfo>
          <p className="card-text">
            {distance && (// only show distance if user location is available and distance is calculated
              <p className="card-text">
                Distance from your current location: {distance} miles
              </p>
            )}
          </p>
    

        <a
          className="btn btn-primary"
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
};

export default TopSpot;