
import './App.css'
import NumberExample from './components/NumberExample'
import StringExample from './components/StringExample'
import BooleanExample from './components/BooleanExample'

function App() {
 //what is useState in react?
 //ans: useState is a React hook used to manage state(data).insight a functional component.
 //When the state value changed, reach automatically re-render the component and updates UI.
 //syntax: const [state, setstate] =usestate(initialvalue);
 //state- store current value
 //setState- update the state value
 //initialize- initial value of the state



  return (
    <>
      <h1>Welcome to react hooks</h1>
      <h2>Number Example</h2>
      <NumberExample />

      {/* <h2>String Example</h2>
      <StringExample /> */}

      {/* <h2>Boolean Example</h2>
      <BooleanExample /> */}


    </>
  )
}

export default App
