const TopSpot = ({ name, description, location }) => {
    const mapsUrl = `https://maps.google.com/?q=${location[0]},${location[1]}`;
return (
    <div data-testid="topspot" className="card mb-3">
        <div className="card-body">
        <h4 className="card-title">{name}</h4>
        <p className="card-text">{description}</p>
        <a className="btn btn-primary"
        href={mapsUrl}
        target="_blank"
        rel ="noopener noreferrer"       
        >
            Open in Google Maps
            </a>
    </div>
    </div>
);
};

export default TopSpot;