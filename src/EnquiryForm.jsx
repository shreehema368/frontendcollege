import { useState } from "react";
import API from "./api";
import "bootstrap/dist/css/bootstrap.min.css";

function EnquiryForm({ collegeId, collegeName, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    college: collegeId,
  });

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    API.post("enquiries/", formData)
      .then(() => {
        setSuccess(true);
        setLoading(false);

        setTimeout(() => {
          onClose();
        }, 1500);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        alert("Error submitting enquiry");
      });
  };

  return (
    <div className="card p-4 mt-3 border-primary shadow-sm">
      <h5 className="mb-3 text-primary">
        📝 Enquiry Form – {collegeName}
      </h5>

      {success && (
        <div className="alert alert-success">
          ✅ Enquiry submitted successfully
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          type="text"
          name="course"
          placeholder="Interested Course"
          onChange={handleChange}
          required
        />

        <div className="d-flex justify-content-end">
          <button
            className="btn btn-secondary me-2"
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EnquiryForm;
