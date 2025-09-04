import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API = "http://localhost:4001";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", email: "", department: "", phone: "", address: "", dob: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "", email: "", department: "", phone: "", address: "", dob: "" });

  async function load() {
    try {
      const res = await axios.get(`${API}/`);
      setPeople(res.data);
    } catch (error) {
      console.error("Failed to load people:", error);
    }
  }

  useEffect(() => { load(); }, []);

  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.email || !form.department || !form.phone || !form.address || !form.dob)
      return alert("Please fill in all fields.");

    try {
      const res = await axios.post(`${API}/`, {
        name: form.name,
        age: Number(form.age),
        email: form.email,
        department: form.department,
        phone: Number(form.phone),
        address: form.address,
        dob: form.dob
      });
      setPeople([...people, res.data]);
      setForm({ name: "", age: "", email: "", department: "", phone: "", address: "", dob: "" });
    } catch (error) {
      console.error("Failed to add person:", error);
    }
  }

  function startEdit(p) {
    setEditId(p._id);
    setEditForm({
      name: p.name,
      age: p.age,
      email: p.email,
      department: p.department,
      phone: p.phone,
      address: p.address,
      dob: p.dob ? new Date(p.dob).toISOString().split("T")[0] : ""
    });
  }

  function cancelEdit() {
    setEditId(null);
  }

  async function saveEdit(id) {
    if (!editForm.name || !editForm.age || !editForm.email || !editForm.department || !editForm.phone || !editForm.address || !editForm.dob)
      return alert("Please fill in all fields.");

    try {
      const res = await axios.put(`${API}/${id}`, {
        ...editForm,
        age: Number(editForm.age),
        phone: Number(editForm.phone),
        dob: editForm.dob
      });
      setPeople(people.map(p => (p._id === id ? res.data : p)));
      setEditId(null);
    } catch (error) {
      console.error("Failed to update person:", error);
    }
  }

  async function deletePerson(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setPeople(people.filter(p => p._id !== id));
    } catch (error) {
      console.error("Failed to delete person:", error);
    }
  }

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h2 className='text-center mb-4'>BIT Students - Add Student</h2>
          <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3' placeholder='Enter Name' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type='number' className='form-control mb-3' placeholder='Enter Age' value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
            <input type='email' className='form-control mb-3' placeholder='Enter Email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input type='text' className='form-control mb-3' placeholder='Enter Department' value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required />
            <input type='number' className='form-control mb-3' placeholder='Enter Phone' value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <input type='text' className='form-control mb-3' placeholder='Enter Address' value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
            <input type='date' className='form-control mb-3' placeholder='Enter DOB' value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} required />
            <button className='btn btn-primary w-100'>Create</button>
          </form>
        </div>
      </div>

      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0 ? (
            <p>No Student Found</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>DOB</th>
                  <th style={{ width: "200px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td><input className='form-control' value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></td>
                        <td><input className='form-control' type='number' value={editForm.age} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })} /></td>
                        <td><input className='form-control' value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} /></td>
                        <td><input className='form-control' value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })} /></td>
                        <td><input className='form-control' type='number' value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} /></td>
                        <td><input className='form-control' value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} /></td>
                        <td><input className='form-control' type='date' value={editForm.dob} onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })} /></td>
                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-secondary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.dob ? new Date(p.dob).toISOString().split("T")[0] : ""}</td>
                        <td>
                          <button className='btn btn-primary me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => deletePerson(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
