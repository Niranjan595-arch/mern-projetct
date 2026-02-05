import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Matchdetails({sidebar}) {
  const [display, setdisplay] = useState([]);
  const[filter,setfilter]=useState("Finished")
    const[page,setpage]=useState(1)

  const { code } = useParams();



  const itemperpage=6

 


  const api = `http://localhost:5000/matches/${code}`;

  const getapi = async () => {
    try {
      const response = await fetch(api);
      if (!response.ok) {
        console.error(`HTTP Error: ${response.status}`);
        return;
      }
      const data = await response.json();
      setdisplay(data.matches ||[]);
      console.log(data.matches);
    } catch (err) {
      console.error("Failed to fetch matches:", err);
    }
  };

  useEffect(() => {
    getapi();
    setpage(1)
  }, [code,filter]);

const filtereddaat=display.filter((item)=>{

if (filter==="Finished")  return item.status==="FINISHED"

if (filter==="Live")  return item.status==="IN_PLAY"
if (filter==="Upcoming")  return item.status==="TIMED"


})

 const lastIndex=page*itemperpage
  const firstindex=lastIndex-itemperpage

  const  itempage=filtereddaat.slice(firstindex,lastIndex)

    const totalPages = Math.ceil(filtereddaat.length / itemperpage);


const paginat=(pagenumber)=>{
  setpage(pagenumber)

}



  return (
    <div className="min-h-screen bg-black mt-33 px-6 py-10 text-white">
                  <Sidebar open={sidebar}/>

      <div className="flex ml-137">


        <h1 className="text-3xl font-bold mb-8 text-center">Matches</h1>
        <Link to="/matches">      <button className="ml-115 bg-blue-800 text-black p-3 rounded-4xl">Back</button>
</Link>
<select value={filter} onChange={(e)=>setfilter(e.target.value)}      className="ml-44 mb-9 bg-amber-900 text-black p-4">
<option value="Finished">Finished</option>
<option value="Live"   >Live</option>
<option value="Upcoming">Upcoming</option>

</select>

      </div>

{filter==="Live"&&filtereddaat.length===0&&display.length>0&&(
<div className="text-center text-gray-400 text-xl mt-20">

<h2> ⚽ No live matches right now</h2>

</div>

)


}




      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {itempage.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 border border-gray-900 rounded-4xl p-9"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-semibold text-gray-300">
                {item.competition.name}
              </h2>
              <h2 className="font-semibold" >
                {item.status}
              </h2>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-col items-center ">
                <img
                  src={item.homeTeam.crest}
                  alt=""
                  className="w-10 h-10 mb-2"
                />
                <p className="text-sm text-center">
                  {item.homeTeam.name}
                </p>
              </div>

              <div className="text-xl font-bold">
                {item.score.fullTime.home} :{" "}
                {item.score.fullTime.away}
              </div>

              <div className="flex flex-col items-center ">
                <img
                  src={item.awayTeam.crest}
                  alt=""
                  className="w-10 h-10 mb-2"
                />
                <p className="text-sm text-center">
                  {item.awayTeam.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>



{
totalPages>1&&(

<div className="mt-9 flex-wrap gap-4  flex justify-center">


{Array.from({length:totalPages },(_,i)=>(


<button className={`px-4 py-2 rounded ${
  page === i + 1
    ? "bg-blue-600 text-white"
    : "bg-gray-700 text-gray-300"
}`} onClick={()=>paginat(i+1)} key={i+1}>

{i+1}

</button>

)  )}





</div>



)
}









    </div>
  );
}

export default Matchdetails;
