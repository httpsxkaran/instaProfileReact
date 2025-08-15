import React from 'react'

function Card({data, setData}) {
  function handel(id){
     setData((prev)=> prev.map((item)=> item.id==id?{...item, isFriend:!item.isFriend}: item))
  }
  return (
    <div className={`flex justify-center items-center flex-wrap gap-4 h-screen w-full bg-gray-900`}> 
        {data.map((item)=> {
            return <div className={`bg-blend-color  shadow-gray-500 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out flex flex-col items-center justify-center w-60 h-80 rounded-lg bg-black`} key={item.id}>
                <img className={`w-24 h-24 rounded-full  m-6 hover:scale-105 hover:shadow-gray-500 hover:shadow-2xs`} src={item.img} alt={item.name}  />
                <h1 className={`text-center text-xl text-white`}>{item.name}</h1>
                <h1 className={`text-center mb-2 text-white`}>Proffesion : {item.prof}</h1>
                <button onClick={()=>handel(item.id)} className={`w-20 h-6 border-black text-[13px] ${item.isFriend? 'bg-white hover:bg-gray-200 text-black ': 'bg-blue-400 hover:bg-blue-600 text-white'} flex items-center mx-auto justify-center rounded-lg bg-blend-color shadow-xs transition-all hover:scale-105 duration-300 ease-in-out border-1`}> {item.isFriend? "Followed": "AddFriend"} </button>
            </div>
        })}
    </div>
  )
}

export default Card