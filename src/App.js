import { BrowserRouter, Routes, Route } from "react-router-dom";
import CollegeList from "./CollegeList";
import AdminEnquiryList from "./AdminEnquiryList";
import AdminLogin from "./AdminLogin"; 
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand"> College Info Portal</span>
        <div>
          <a href="/" className="btn btn-outline-light me-2">
            Home
          </a>
          <a href="/admin-login" className="btn btn-outline-light">
            Admin
          </a>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* USER WEBSITE */}
        <Route
          path="/"
          element={
            <>
              <div className="bg-light text-center p-4">
                <h3 className="text-primary">
                  Welcome to College Information Portal
                </h3>
                <p>Explore colleges and submit enquiries</p>
              </div>

              <CollegeList />
            </>
          }
        />

     
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/admin-enquiries" element={<AdminEnquiryList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
