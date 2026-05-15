import DestinationCard from "@/components/DestinationCard";
import React from "react";

const DestinationsPage = async () => {
  const res = await fetch("http://localhost:4000/destinations");
  const destinations = await res.json();
  console.log(destinations);
  return (
    <div className="max-w-7xl mx-auto">
      <h2>All Destinations</h2>
      <div className="grid grid-cols-2">
        {destinations.map((destination) => (
          <DestinationCard key={destination._id} destination={destination} />
        ))}
      </div>
    </div>
  );
};

export default DestinationsPage;
