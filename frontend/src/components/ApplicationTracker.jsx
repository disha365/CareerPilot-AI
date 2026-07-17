import { useEffect, useState } from "react";
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from "../services/api";

function ApplicationTracker() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const loadApplications = async () => {
    try {
      setLoading(true);

      const res = await getApplications();

      setApplications(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleAdd = async () => {
    if (!company.trim() || !role.trim()) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await addApplication({
        company: company.trim(),
        role: role.trim(),
        status,
      });

      // Clear form immediately
      setCompany("");
      setRole("");
      setStatus("Applied");

      // Reload applications
      await loadApplications();
    } catch (error) {
      console.error(error);
      alert("Failed to add application.");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateApplication(id, newStatus);
      await loadApplications();
    } catch (error) {
      console.error(error);
      alert("Failed to update application.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      await deleteApplication(id);
      await loadApplications();
    } catch (error) {
      console.error(error);
      alert("Failed to delete application.");
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow-md p-10">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Application Tracker
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Manage all your job applications in one place.
        </p>

        <div className="grid md:grid-cols-4 gap-4 mt-10">

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="border-2 border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border-2 border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border-2 border-gray-300 rounded-lg p-3"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
          >
            Add Application
          </button>

        </div>

        <div className="mt-12">

          {loading ? (
            <p className="text-center text-gray-600">
              Loading...
            </p>
          ) : applications.length === 0 ? (
            <p className="text-center text-gray-500">
              No applications added yet.
            </p>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="bg-gray-100">

                    <th className="p-4 text-left">Company</th>
                    <th className="p-4 text-left">Role</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-center">Action</th>

                  </tr>

                </thead>

                <tbody>

                  {applications.map((app) => (

                    <tr
                      key={app.id}
                      className="border-b"
                    >

                      <td className="p-4">
                        {app.company}
                      </td>

                      <td className="p-4">
                        {app.role}
                      </td>

                      <td className="p-4">

                        <select
                          value={app.status}
                          onChange={(e) =>
                            handleStatusChange(
                              app.id,
                              e.target.value
                            )
                          }
                          className="border rounded-lg p-2"
                        >
                          <option>Applied</option>
                          <option>Interview</option>
                          <option>Offer</option>
                          <option>Rejected</option>
                        </select>

                      </td>

                      <td className="p-4 text-center">

                        <button
                          onClick={() => handleDelete(app.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default ApplicationTracker;