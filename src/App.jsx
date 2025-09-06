import { useEffect,useState } from 'react'
import Recipe from './component/Recipe.jsx';
import './App.css'

export default function App() {
  const APP_ID = 'ff952d16';
  const APP_KEY = '784bd1351569f66affc0694c16a72849'
  let [value,setValue] = useState("");
  let [query, setqueryvalue] = useState("soup");
  let [listdish, setlistdish] = useState([])

  useEffect(()=>{
    async function getData(){
    let res = await fetch(`https://api.edamam.com/api/recipes/v2?type=public&q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}`,
      { headers: {
        "EDAMAM-ACCOUNT-USER": "Student"
      }}
    )
    
    let response = await res.json();
    setlistdish(response.hits);
    console.log(response);
  }

  getData()
 },[query])

 function search(evnt){
  setValue(evnt.target.value)
 }
  function searchhandler(e){
    e.preventDefault()
    setqueryvalue(value);
    setValue("");
  }

  console.log(listdish);
  return (
    <>
      <form onSubmit={searchhandler}>
        <input type="text" onChange={search} value={value}/>
        <button type='submit'className='button' >
        <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        viewBox="0 0 20 20"
        height="20"
        fill="none"
        className="svg-icon"
>
  <g strokeWidth="1.5" strokeLinecap="round" stroke="#5d41de">
    <circle r="2.5" cy="10" cx="10"></circle>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.39079 2.80235c.53842-1.51424 2.67991-1.51424 3.21831-.00001.3392.95358 1.4284 1.40477 2.3425.97027 1.4514-.68995 2.9657.82427 2.2758 2.27575-.4345.91407.0166 2.00334.9702 2.34248 1.5143.53842 1.5143 2.67996 0 3.21836-.9536.3391-1.4047 1.4284-.9702 2.3425.6899 1.4514-.8244 2.9656-2.2758 2.2757-.9141-.4345-2.0033.0167-2.3425.9703-.5384 1.5142-2.67989 1.5142-3.21831 0-.33914-.9536-1.4284-1.4048-2.34247-.9703-1.45148.6899-2.96571-.8243-2.27575-2.2757.43449-.9141-.01669-2.0034-.97028-2.3425-1.51422-.5384-1.51422-2.67994.00001-3.21836.95358-.33914 1.40476-1.42841.97027-2.34248-.68996-1.45148.82427-2.9657 2.27575-2.27575.91407.4345 2.00333-.01669 2.34247-.97026z"
    ></path>
  </g>
  </svg>

  <span className='lable'>search</span></button>

</form>

      {listdish.map((value, idx) => {
        return <Recipe key={idx} listitem={value} idxvalue={idx} />
      })}

    </>
  )

 }