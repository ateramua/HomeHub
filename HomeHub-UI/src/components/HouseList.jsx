import HouseRow from "./HouseRow";
import React, { useEffect, useState } from "react";


// const houseArray = [
//     {
//         id: 1,
//         address: "12 valley kings, Geneva",
//         country: "Switzerland",
//         photo: "164558",
//         price: 9000,
//         description: "Beautiful home in Geneva"
//     },
//     {
//         id: 2,
//         address: "89 Road of Forks, Bern",
//         country: "Switzerland",
//         photo: "259600",
//         price: 500000,
//         description: "Modern house in Bern"
//     },
// ];

const HouseList = () => {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null);     // Error state

  useEffect(() => {
    const fetchHouses = async () => {
      try {
        setLoading(true); // Start spinner
        const response = await fetch("http://localhost:4000/house");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const housesData = await response.json();
        setHouses(housesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // Stop spinner
      }
    };

    fetchHouses();
  }, []);

  const addHouse = () => {
    setHouses([
      ...houses,
      {
        id: 7,
        address: "8918 Rittenhouse Cir, Charlotte",
        country: "USA",
        photo: "277667",
        price: 9000000,
        description: "Modern house in Charlotte",
      },
    ]);
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="text-danger text-center">Error: {error}</p>;
  }

  return (
    <>
      <div className="row mb-2">
        <h5 className="themeFontColor text-center">
          Houses currently on the market
        </h5>
      </div>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Address</th>
            <th>Country</th>
            <th>Asking Price</th>
          </tr>
        </thead>
        <tbody>
          {houses.map((h) => (
            <HouseRow key={h.id} house={h} />
          ))}
        </tbody>
      </table>
      <div className="text-center">
        <button onClick={addHouse} className="btn btn-primary">
          Add
        </button>
      </div>
    </>
  );
};

export default HouseList;
