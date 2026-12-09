import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const API_URL = 'http://localhost:8080/api/employees';
const initialForm = {
firstName: '',
lastName: '',
email: '',
department: '',
salary: '',
};

function App() {
  const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');
    const [success , setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    async function fetchEmployees() {
     setLoading(true);

    try{
     const response = await fetch(API_URL);
     if (!response.ok) {
      throw new Error('Failed to fetch employees');
     }
        const data = await response.json();
        setEmployees(data);
        setError('');
    } catch (error) {
    console.error('Error fetching employees:', error);
    setError('Failed to fetch employees. Please try again later.');
    } finally {
      setLoading(false);
    }
}
// Fetch employees when component loads

useEffect ( () => {
 fetchEmployees();}, []);

 // Handle form input changes

 function handleChange(e){
 const { name, value } = e.target;

 setForm ( (prev) => ({
 ...prev, [name]: value ,}));
 }

async function handleSubmit(e) {
  e.preventDefault();
  setSaving(true);
  setError('');
  setSuccess('');
   const isEditing = editingId !== null;
    try {

    const response = await fetch(isEditing ? `${API_URL}/${editingId}`: API_URL,
     {
    method: isEditing ?'PUT' : 'POST',
    headers: {
    'Content-Type': 'application/json',
    },
    body: JSON.stringify(form),
    });
    if(!response.ok) {
    throw new Error ('Failed to save employee');
    }
    setSuccess(isEditing?'Employee saved successfully'
    : 'Employee added successfully');
    setForm(initialForm);
    setEditingId(null);
    await fetchEmployees();
    }
    catch(error){
    console.error (error);
    setError(error.message);
    }
    finally{
    setSaving(false);}
  }
function handleEdit(employee){
     setEditingId (employee.id);
     setForm({
     firstName : employee.firstName,
        lastName : employee.lastName,
        email : employee.email,
        department : employee.department,
        salary : employee.salary,
     })
     setError('');
     setSuccess('');
}
async function handleDelete(id){
const confirmDelete = window.confirm('Are you sure you want to delete this employee?');

if(!confirmDelete){
return;
}
setError('');
setSuccess('');

try{
const response = await fetch(`${API_URL}/${id}`,{
method: 'DELETE',});

if(!response.ok){
throw new Error('Failed to delete employee');
}
setSuccess('Employee deleted successfully');
await fetchEmployees();
}
catch(error){
console.error('Error deleting employee',error);
setError(error.message);
}
}
return (
    <div className="App">
      <h1>Employee Management</h1>
      <form onSubmit = {handleSubmit}>
      <input
      type = "text"
      name = "firstName"
      placeholder = " First Name"
      value = {form.firstName}
      onChange = {handleChange}
      required
      />
      <input
      type = "text"
      name = "lastName"
        placeholder = " Last Name"
        value = {form.lastName}
        onChange = {handleChange}
        required
      />

      <input
      type = "email"
      name ="email"
        placeholder = " Email"
        value = {form.email}
        onChange = {handleChange}
        required
      />
      <input
      type ="text"
      name = "department"
        placeholder = " Department"
        value = {form.department}
        onChange = {handleChange}
        required
      />
        <input
        type = "number"
        name = "salary"
        placeholder = " Salary"
        value = {form.salary}
        onChange = {handleChange}
        required
        />

       <button type ="submit" disabled = {saving}>
        {saving ? 'Saving...' : editingId != null ? 'update Employee'
        : 'Add Employee'}
         </button>
         </form>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
                <td>
                <button type = "button" onClick = {()=> handleEdit(employee)}>
                Edit
                </button>
                <button type ="button" onClick = {()=>handleDelete(employee.id)}>
                Delete </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}


export default App;
