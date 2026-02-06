import { useEffect, useState } from "react";
import API from "./api";
import EnquiryForm from "./EnquiryForm";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPaintBrush, FaCogs, FaSchool, FaUniversity } from "react-icons/fa";

function CollegeList() {
  const [colleges, setColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [collegeType, setCollegeType] = useState("");

  useEffect(() => {
    let url = "colleges/";
    if (collegeType) url += `?type=${collegeType}`;

    API.get(url)
      .then((res) => setColleges(res.data))
      .catch((err) => console.log(err));
  }, [collegeType]);

  const getCollegeIcon = (type) => {
    switch (type) {
      case "arts":
        return <FaPaintBrush className="me-2 text-success" />;
      case "engineering":
        return <FaCogs className="me-2 text-warning" />;
      case "polytechnic":
        return <FaSchool className="me-2 text-info" />;
      default:
        return <FaUniversity className="me-2 text-primary" />;
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-center mb-4 text-primary fw-bold">
        🎓 Colleges List
      </h2>

      
      <div className="text-center mb-4">
        <button
          className={`btn me-2 ${collegeType === "" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setCollegeType("")}
        >
          <FaUniversity className="me-1" /> All
        </button>
        <button
          className={`btn me-2 ${collegeType === "arts" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setCollegeType("arts")}
        >
          <FaPaintBrush className="me-1" /> Arts
        </button>
        <button
          className={`btn me-2 ${collegeType === "engineering" ? "btn-warning text-white" : "btn-outline-warning"}`}
          onClick={() => setCollegeType("engineering")}
        >
          <FaCogs className="me-1" /> Engineering
        </button>
        <button
          className={`btn ${collegeType === "polytechnic" ? "btn-info text-white" : "btn-outline-info"}`}
          onClick={() => setCollegeType("polytechnic")}
        >
          <FaSchool className="me-1" /> Polytechnic
        </button>
      </div>

      {/* COLLEGE CARDS */}
      <div className="row">
        {colleges.length > 0 ? (
          colleges.map((college) => (
            <div className="col-md-4 mb-4" key={college.id}>
              <div className="card shadow-sm h-100 hover-card border-0">
                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold">
                    {getCollegeIcon(college.type)}
                    {college.name}
                  </h5>
                  <p className="text-muted">{college.location}</p>
                  <p className="flex-grow-1">{college.description}</p>

                  <button
                    className={`btn mt-auto ${
                      college.type === "arts"
                        ? "btn-success"
                        : college.type === "engineering"
                        ? "btn-warning text-white"
                        : college.type === "polytechnic"
                        ? "btn-info text-white"
                        : "btn-primary"
                    }`}
                    onClick={() => setSelectedCollege(college)}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">No colleges found</p>
        )}
      </div>

     
      {selectedCollege && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content shadow-lg">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">
                    Enquiry – {selectedCollege.name}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setSelectedCollege(null)}
                  ></button>
                </div>

                <div className="modal-body">
                  <EnquiryForm
                    collegeId={selectedCollege.id}
                    collegeName={selectedCollege.name}
                    onClose={() => setSelectedCollege(null)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* HOVER CARD CSS */}
      <style>{`
        .hover-card:hover {
          transform: translateY(-5px);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}

export default CollegeList;
