import { StoreProvider } from "./Context/StoreContext";
import AppRoutes from "./routes/AppRoutes";

import "./App.css";
function App() {
    return (
        <StoreProvider>
            <AppRoutes />
        </StoreProvider>
    );
}

export default App;
