import React, { useState, useEffect } from 'react';
import validator from 'validator'

const App = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    setUsers(storedUsers);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!name || !email) return alert('Complete all fields')

    //  if (!validator.isEmail(email)) {
    //   alert("Invalid email address");
    //   return;
    // }

     let updatedUsers;

    if(editId){
      updatedUsers = users.map((u)=>
        editId === u.id ? {...u,name,email} : u
      );
      setEditId(null);
    }else{
      updatedUsers = [...users,
        {id:Date.now(),name,email}
      ]
    }

    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    setName("");
    setEmail("");

  };

  const handleDelete = (id) => {
    const updatedUsers = users.filter((user)=>user.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  }

  const handleEdit = (u) => {
    setEditId(u.id);
    setName(u.name);
    setEmail(u.email);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>LocalStorage CRUD</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"} 
      </button>

      <hr />

      {users.map((u) => (
        <div key={u.id}>
          <b>{u.name}</b> — {u.email}
          <br />
          <button onClick={() => handleEdit(u)}>Edit</button>
          <button onClick={() => handleDelete(u.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;