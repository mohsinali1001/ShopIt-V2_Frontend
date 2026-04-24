import "./App.css"; //For Styles

import { BrowserRouter as Router, Routes,Route } from "react-router-dom";

import Header from "./components/layout/Header";
import WebFooter from "./components/layout/WebFooter";
import { Toaster } from "react-hot-toast";
import useUserRoutes from "./components/routes/UserRoutes";
import useAdminRoutes from "./components/routes/AdminRoutes";
import NotFound from "./components/layout/NotFound";

function App() {
  const userRoutes = useUserRoutes();
  const adminRoutes = useAdminRoutes();
  return (
    <Router>
      <div className="App">
        <Toaster position="top-center" />
        <Header />
        <div className="container">
          <Routes>
            {userRoutes}
            {adminRoutes}
            <Route path="*" element={<NotFound/>}/>
          </Routes>
        </div>
        <WebFooter />
      </div>
    </Router>
  );
}

export default App;
