import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStoryById, handleApiError } from "../services/storyService";

function StoryDetails() {
  const { id } = useParams();

  const [vehicle, setVehicle] =
    useState(null);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    fetchVehicle();
  }, []);

  const fetchVehicle = async () => {
    try {
      const data =
        await getStoryById(id);

      setVehicle(data);
      setError(null);
    } catch (error) {
      const errorMessage = handleApiError(error);
      setError(errorMessage);
      console.error(error);
    }
  };

  if (error)
    return (
      <div>
        <h2>Error</h2>
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/">Back to List</Link>
      </div>
    );

  if (!vehicle)
    return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{vehicle.make} {vehicle.model}</h2>

      <p>Year: {vehicle.year}</p>

      <div style={{ marginTop: "20px" }}>
        <Link to={`/edit/${id}`}>Edit</Link>
        <Link to="/" style={{ marginLeft: "10px" }}>Back to List</Link>
      </div>
    </div>
  );
}

export default VehicleDetails;
