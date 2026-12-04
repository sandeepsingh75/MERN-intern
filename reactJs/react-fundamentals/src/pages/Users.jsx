import React, { useEffect, useState } from "react";
import axios from "axios";

const Users = () => {
  const [users, setUsers] = useState(null);
  const fetchUsers = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    setUsers(response.data);
  };

  console.log("users:", users);

  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    // <div className="p-3 my-5 font-bold">
    //   <h1 className=" text-2xl">Users List</h1>

    //   <div className="flex flex-wrap mx-auto">
    //     {users?.map((user) => (
    //       <div key={user.id} className="w-1/4 bg-gray-300 p-8 font-normal rounded-lg m-3">
    //         <div>
    //           <span className="font-bold">Id:</span> <span> 1</span>
    //         </div>
    //         <div className="my-2">
    //           <span className="font-bold ">Title:</span>{" "}
    //           <span>
    //             {" "}
    //             sunt aut facere repellat provident occaecati excepturi optio
    //             reprehenderit
    //           </span>
    //         </div>
    //         <div className="my-2">
    //           <span className="font-bold">Description:</span>{" "}
    //           <span className="font-normal">
    //             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum
    //             alias quisquam deleniti veritatis eum eos odio aspernatur
    //             quibusdam, eaque hic.
    //           </span>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </div>
    <div>
      
    </div>
  );
};

export default Users;
