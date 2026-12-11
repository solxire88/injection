"use client"
import { useEffect, useState } from 'react';



export default function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('/api/getUsers')
            .then((response) => response.json())
            .then((data) => setUsers(data));
    }, []);

    return (
        <ul>
            {/* {users.map((user) => ( */}
            {/*     <li key={user.id}>{user.name}</li> */}
            {/* ))} */}
        </ul>
    );
}
