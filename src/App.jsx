
import { Suspense } from 'react'
import './App.css'
import Phones from './components/Phones'



const phoneFetch = () => { 
  const fetchData = fetch('../public/phone.json').then(res => res.json())
  return fetchData;
}

function App() {
  const phonePromise = phoneFetch()
  return (
    <>
      <Suspense fallback={<h2>Page Loading........</h2>}>
        <Phones phonePromise={phonePromise}></Phones>
      </Suspense>
      
    </>
  )
}

export default App
