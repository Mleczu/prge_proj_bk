import React, { useEffect, useState } from 'react';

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
                    users?.map(user =>
                        <div className={"listOfItems__user"} key={user.id}>
                            Name: {user.name},
                            Posts: {user.posts},
                            Location: {user.location}
                        </div>
                    )
                }
            </div>

        </div>
    )
}

export default ListOfItems;