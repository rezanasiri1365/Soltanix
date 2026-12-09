
import AppRoutes from "./routes/AppRoutes";
import { StoreProvider } from "./context/StoreContext";
import "./App.css";

function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  );
}

export default App;
