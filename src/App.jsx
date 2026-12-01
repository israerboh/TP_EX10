import './App.css';
import{ useState , useMemo , useEffect} from 'react';


function App() {
    const nombres=[12,62,34,90,85,77];
    const [recherche,setRecherche]=useState("");
    const [count,setCount]=useState(0);
    const nombresFiltres = useMemo(() => {
      console.log("in memo")
      return nombres.filter((n) => 
    n.toString().includes(recherche)
  );
}, [recherche]);
function test (){
  console.log("test")
}
useEffect(()=>{
  console.log("app rendred");
});
function increment (){
  return setCount(count+1)
}
const somme = nombresFiltres.reduce((total,n) => total + n, 0);
  return (
    <>
    {test()}
    <h1>Calcul des nombres</h1>
    <input type="text" placeholder="rechecher un nombre ..." value={recherche} onChange={(e) => setRecherche(e.target.value)}/>
    <ul>
    {nombresFiltres.map((n, index) => (
        <li key={index}>{n}</li>
    ))}
</ul>
<p>{count}</p>
    <button onClick={increment}>increment</button>

 <h2>somme : {somme}</h2>
    </>

  );
}

export default App;