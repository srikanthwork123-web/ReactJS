import './App.css'
import Student,{Student1} from './Student';
import User,{UserArray,UserArrayClass} from './User';
import EventExamples from './EventExamples';
import StateExamples from './StateExamples';

function App() {
 
  return (
    <>
      {/* <Student /> 
      <Student1 studentId={101} studentName="Koteswar" age={25} address="Hyderabad" phone={9876543210} department="Computer Science" />
      <PropsExample />
      <PropsArrayExample />
      <PropsArrayClassExample/> 
      <EventExamples/>*/}
      <StateExamples/>
    </>
  )
}

export function PropsExample() {
  return (
    <>
      <h3>Basic Props Example</h3>

      <User
          name="John"
          age={30}
          location="New York"
      />
    </>
  );
}

export function PropsArrayExample() {

  const years: number[] = [1964, 1965, 1966];

  const car = {
    name: "Koteswar",
    location: "Hyderabad"
  };

  return (
    <>
      <h2>Props Array Example</h2>

      <UserArray
        years={years}
        carinfo={car}
      />
    </>
  );
}

export function PropsArrayClassExample() {
  // Array
  const years: number[] = [
    1964,
    1965,
    1966,
    1967
  ];

  // Object
  const carInfo = {
    name: "Koteswar",
    location: "Hyderabad"
  };

  return (
    <div>

      <h1>React TypeScript Props Example</h1>

      <UserArrayClass
        years={years}
        carinfo={carInfo}
      />

    </div>
  );

}

export default App
