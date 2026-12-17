import React, { useEffect, useState } from 'react';
import OutlinedCard from "../components/UserCard";

function ListOfItems() {
    const [users, setUsers] = useState([]);
    useEffect(()=>{
        fetch('http://localhost:10004/app/users_db')
            .then(response => response.json())
            .then(data => {
                console.log(users)
                setUsers(data)
                console.log(users)
            })
    }, [])

    return (
        <div className={"listOfItems"}>
            <h1 className={"listOfItems__title"}>Lista użytkowników</h1>

            <div className={"listOfItems__listbox"}>
                {
                    users?.map(user => <OutlinedCard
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