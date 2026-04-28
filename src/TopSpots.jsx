import TopSpot from "./TopSpot";

const TopSpots = ({ spots }) => {
    return (
        <div data-testid="topspots">
            {spots.map((topSpot) => (
                <TopSpot 
                key={topSpot.id} 
                name={topSpot.name}
                description={topSpot.description}
                location={topSpot.location}
               
                />
            ))}
        </div>
    );
};

export default TopSpots;
