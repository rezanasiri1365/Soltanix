import { useNavigate } from "react-router-dom";


import type { UserLocation } from "../services/LocationServices";
import LocationPage from "../pages/Location/LocationPage";

function LocationRoute() {
  const navigate = useNavigate();

  const handleLocationSaved = (location: UserLocation ) => {
    console.log("User Location:", location);

    navigate("/home");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <LocationPage
      onLocationSaved={handleLocationSaved}
      onLoginClick={handleLogin}
    />
  );
}

export default LocationRoute;