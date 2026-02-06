import { useEffect, useState } from "react";
import API from "./api";
import "bootstrap/dist/css/bootstrap.min.css";

function AdminEnquiryList() {
  const [enquiries, setEnquiries] = useState([]);
  const [collegeId, setCollegeId] = useState("");

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = (college = "") => {
    let url = "enquiry-list/";
    if (college) url += `?college=${college}`;

    API.get(url)
      .then((res) => setEnquiries(res.data))
      .catch((err) => console.log(err));
  };

  const handleFilter = () => {
    fetchEnquiries(collegeId);
  };

  return (
    <div className="container mt-5 mb-5">
      {/* HEADER */}
      <div className="text-center mb-4 p-4 rounded shadow" style={{ background: "#f0f8ff" }}>
        <h2 className="text-primary fw-bold">📩 Admin – Enquiry List</h2>
        <p className="text-muted">View and filter college-wise enquiries</p>
      </div>

      {/* FILTER */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-4 mb-2">
          <input
            type="number"
            className="form-control"
            placeholder="Enter College ID"
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
          />
        </div>
        <div className="col-md-2 mb-2">
          <button className="btn btn-primary w-100" onClick={handleFilter}>
            Filter
          </button>
        </div>
      </div>

     
      <div className="card shadow">
        <div className="card-body">
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Course</th>
                <th>College</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length > 0 ? (
                enquiries.map((e) => (
                  <tr key={e.id}>
                    <td>{e.name}</td>
                    <td>{e.email}</td>
                    <td>{e.mobile}</td>
                    <td>{e.course}</td>
                    <td>{e.college_name}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No enquiries found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      
      <style>{`
        table tbody tr:hover {
          background-color: #f1f1f1;
          transition: 0.3s;
        }
      `}</style>
    </div>
  );
}

export default AdminEnquiryList;
