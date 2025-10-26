import './App.css'
import Phones from './components/Phones/Phones'

const smartPhonePromise=fetch('../public/phone_api.json').then(res=>res.json())

function App() {
  return (
    <>
      <div>
        <h1>Smart Phone Buy And Sell</h1>
        <div>
          <Phones smartPhonePromise={smartPhonePromise}></Phones>
        </div>
      </div>

    </>
  )
}

export default App
