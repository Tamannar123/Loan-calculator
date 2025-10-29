import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);     
  const [page, setPage] = useState(1);        
 


  useEffect(()=>{
const fetchdata = async () => {
   
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=5&_page=${page}`
    );
    const result = await res.json();
    setData(result);
   
};

    fetchdata();
  }, [page]);

  

  return (
    <>

      <h2>📄 Paginated Posts</h2>

     
        <p>current page:{page}</p>
     
        
          {data.map((item) => (
            <p key={item.id} >
              {item.title}
            </p>
          ))}
        
      <button onClick={()=>setPage(page+1)}>next</button>

     
      

    </>

    
   
  );
};

export default App;
