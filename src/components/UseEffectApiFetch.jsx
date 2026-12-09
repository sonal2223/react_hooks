import React, {useState, useEffect} from 'react'

const UseEffectApiFetch = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] =useState(true);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/comments")

        .then(response =>{
            if(!response.ok){
                throw new Error("Failed to fetch Users");
            }
            return response.json();
        })
        .then(data =>{
            setUsers(data);
            setLoading(false);

        })
        .catch(error => {
            console.log(error);
            setLoading(false);
        })
    }, []);

  return (
    <div>
         <h1>Fetch Api Data</h1>
         {loading ? (
            <h5>Loading Users...</h5>
         ) : (
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Website</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user=>(
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.website}</td>

                        </tr>

                    ))}
                </tbody>

            </table>

         )}
    </div>
  )
}

export default UseEffectApiFetch