import React, { useEffect, useState } from 'react';
import OutlinedCard from "../components/UserCard";
import {TextField} from "@mui/material";

function ListOfItems() {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(()=>{
        fetch('http://localhost:10004/app/users_db')
            .then(response => response.json())
            .then(data => {
                console.log(users)
                setUsers(data)
                console.log(users)
            })
    }, [])

    const filteredUsers = users.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className={"listOfItems"}>
            <h1 className={"listOfItems__title"}>Lista użytkowników</h1>

            <TextField
                id={"filled-basic"}
                label={"Filled"}
                variant="filled"
                onChange={(event) => setSearchTerm(event.target.value)}
            />

            <div className={"listOfItems__listbox"}
                style={{padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem'}}
            >
                {
                    (searchTerm.length > 0 ? filteredUsers : users)?.map(user => <OutlinedCard
                        id={user.id}
                        name={user.name}
                        location={user.location}
                        posts={user.posts}
                    />
                    )
                }
            </div>

        </div>
    )
}

export default ListOfItems;