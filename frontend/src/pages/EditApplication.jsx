import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getApplication,
  updateApplication,
} from "../api/api";

function EditApplication() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "APPLIED",
    appliedDate: "",
    jobDescription: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  // Load existing application
  useEffect(() => {

    async function loadApplication() {

      try {

        const data = await getApplication(id);

        setFormData({
          company: data.company || "",
          role: data.role || "",
          status: data.status || "APPLIED",
          appliedDate: data.appliedDate || "",
          jobDescription: data.jobDescription || "",
          notes: data.notes || "",
        });

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    }

    loadApplication();

  }, [id]);


  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setSaving(true);
    setError("");

    try {

      await updateApplication(id, formData);

      navigate("/dashboard");

    } catch (error) {

      setError(error.message);

    } finally {

      setSaving(false);

    }

  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-10">
        <p>Loading application...</p>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50">

      <main className="mx-auto max-w-3xl px-6 py-10">

        <div className="rounded-xl border bg-white p-8">

          <h1 className="text-2xl font-bold">
            Edit Application
          </h1>

          <p className="mt-1 text-gray-500">
            Update your job application
          </p>


          {error && (
            <div className="mt-5 rounded-lg bg-red-100 p-4 text-red-700">
              {error}
            </div>
          )}


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            <div>

              <label className="mb-1 block font-medium">
                Company
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                required
              />

            </div>


            <div>

              <label className="mb-1 block font-medium">
                Role
              </label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                required
              />

            </div>


            <div>

              <label className="mb-1 block font-medium">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >

                <option value="APPLIED">Applied</option>
                <option value="INTERVIEW">Interview</option>
                <option value="OFFER">Offer</option>
                <option value="REJECTED">Rejected</option>

              </select>

            </div>


            <div>

              <label className="mb-1 block font-medium">
                Applied Date
              </label>

              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

            </div>


            <div>

              <label className="mb-1 block font-medium">
                Job Description
              </label>

              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-lg border p-3"
              />

            </div>


            <div>

              <label className="mb-1 block font-medium">
                Notes
              </label>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-lg border p-3"
              />

            </div>


            <div className="flex gap-3 pt-3">

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="rounded-lg border px-6 py-3"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </main>

    </div>
  );
}

export default EditApplication;