import { StoreProvider } from "./Context/StoreContext";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./Context/AuthContext";

import "./App.css";
function App() {
    return (
        <AuthProvider>
            <StoreProvider>
                <AppRoutes />
            </StoreProvider>
        </AuthProvider>
    );
}

export default App;
