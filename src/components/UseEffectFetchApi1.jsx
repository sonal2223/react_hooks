import React , {useState, useEffect} from 'react'

const UseEffectFetchApi1 = () => {
    const [comments, setComments] = useState([]);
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
                    setComments(data);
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
                        <th>Body</th>
                    </tr>
                </thead>
                <tbody>
                    {comments.map(comments=>(
                        <tr key={comments.id}>
                            <td>{comments.id}</td>
                            <td>{comments.name}</td>
                            <td>{comments.email}</td>
                            <td>{comments.body}</td>

                        </tr>

                    ))}
                </tbody>

            </table>

         )}
    </div>
  )
}

export default UseEffectFetchApi1

//timer eaxmple start, stop , reset 
//second. setsecond, timerid, isrunning