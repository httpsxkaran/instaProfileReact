import React, { useState } from 'react'
import Card from './Card';
function App() {
  const [data, setData] = useState([
    {id : 1, name : "Karan", img : "https://plus.unsplash.com/premium_photo-1727942419945-1908baae3c8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFsZSUyMG1vZGVsfGVufDB8fDB8fHww", prof : "Student", isFriend : false},
    {id : 2, name : "Atul", img : "https://images.unsplash.com/photo-1536303158031-c868b371399f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFsZSUyMG1vZGVsfGVufDB8fDB8fHww", prof : "Data Analyst", isFriend : false},
    {id : 3, name : "Patel", img : "https://images.unsplash.com/photo-1626978407649-de62156f1548?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hbGUlMjBtb2RlbHxlbnwwfHwwfHx8MA%3D%3D", prof : "Software Engineer", isFriend : false},
    {id : 4, name : "Pal", img : "https://images.unsplash.com/photo-1634295889011-439a70d7799b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFsZSUyMG1vZGVsfGVufDB8fDB8fHww", prof : "Developer", isFriend : false},
    {id : 5, name : "Pratik", img : "https://images.unsplash.com/photo-1533488069324-f9265c15d37f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1hbGUlMjBtb2RlbHxlbnwwfHwwfHx8MA%3D%3D", prof : "Marketing Manager", isFriend : false},
  ])
  return (
    <div >
    
    <Card data = {data} setData={setData}></Card>
    </div>
    
  )
}

export default App