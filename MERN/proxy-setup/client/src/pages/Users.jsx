import React, {useState, useEffect} from 'react';
import axios from 'axios';
import api from '../api/axiosInstance';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // const response = await axios.get("/api/users");
        const response = await api.get("/users");
        console.log("response:",response)

        setUsers(response.data.users);
      } catch (error) {
        console.log("API Error:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>User List</h1>

      {users.map((user) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </div>
  );
};

export default Users
