
import './App.css'
import NumberExample from './components/NumberExample'
import StringExample from './components/StringExample'
import BooleanExample from './components/BooleanExample'
import BooleanLightDarkMode from './components/BooleanLightDarkMode'
import DisplayListArray from './components/DisplayListArray'
import AddListArray from './components/AddListArray'
import RemoveListArray from './components/RemoveListArray'
import StudentDetailsObject from './components/StudentDetailsObject'
import UpdateStudentData from './components/UpdateStudentData'
import UpdateEmployeeData from './components/UpdateEmployeeData'
import InputeState from './components/InputeState'
import SearchInput from './components/SearchInput'
import UseEffectExample from './components/UseEffectExample'
import UseEffectWithDependencyArray from './components/UseEffectWithDependencyArray'
import UseEffectEmptyArray from './components/UseEffectEmptyArray'
import UseEffectDigitalClock from './components/UseEffectDigitalClock'
import UseEffectApiFetch from './components/UseEffectApiFetch'
import UseEffectFetchApi1 from './components/UseEffectFetchApi1'
import TimerExample from './components/TimerExample'
import ControlledComponentuseState from './components/ControlledComponentuseState'
import UncontrolledComponentsRef from './components/UncontrolledComponentsRef'
import ConditionalStatements from './components/ConditionalStatements'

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
      {/* <h1>Welcome to react hooks</h1>
      <h2>Number Example</h2>
      <NumberExample /> */}

      {/* <h2>String Example</h2>
      <StringExample /> */}

      {/* <h2>Boolean Example</h2>
      <BooleanExample /> */}

      {/* <h2>BooleanLightDarkMode Example</h2>
      <BooleanLightDarkMode/> */}

     {/* <h3>DisplayListArray</h3>
     <DisplayListArray/> */}

      {/* <h2>AddListArray</h2>
      <AddListArray/> */}
       
       {/* <h2>RemoveListArray</h2>
      <RemoveListArray/> */}

{/* <StudentDetailsObject/> */}

{/* <UpdateStudentData/> */}

{/* <UpdateEmployeeData/> */}

{/* <InputeState/> */}

{/* <SearchInput/> */}

{/* <UseEffectExample/> */}

{/* <UseEffectWithDependencyArray/> */}

{/* <UseEffectEmptyArray/> */}

{/* <UseEffectDigitalClock/> */}

{/* <UseEffectApiFetch/> */}

{/* <UseEffectFetchApi1/> */}

{/* <TimerExample/> */}

{/* <ControlledComponentuseState/> */}

{/* <UncontrolledComponentsRef/> */}

<ConditionalStatements/>

    </>
  )
}

export default App
