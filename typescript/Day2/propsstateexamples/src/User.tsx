import{ Component } from "react";

export interface UserProps {
  name: string;
  age: number;
  location?: string;
}

function User({ name, age, location }: UserProps) {
  return (
    <>
      <h4>User Details</h4>

      <p>Name: {name}</p>

      <p>Age: {age}</p>

      {location && <p>Location: {location}</p>}
    </>
  );
}

//props array function component example
interface CarInfo {
  name: string;
  location: string;
}

interface UserArrayProps {
  years: number[];
  carinfo: CarInfo;
}

export function UserArray({ years, carinfo }: UserArrayProps) {
  return (
    <>
      <h4>Array Props</h4>

      <p>{years.join(", ")}</p>

      <p>{carinfo.name}</p>

      <p>{carinfo.location}</p>
    </>
  );
}

// Object Interface
interface CarInfo {
  name: string;
  location: string;
}

// Props Interface
interface UserArrayProps {
  years: number[];
  carinfo: CarInfo;
}

export class UserArrayClass extends Component<UserArrayProps> {

  render() {

    const { years, carinfo } = this.props;

    return (
      <div
        style={{
          border: "2px solid blue",
          padding: "15px",
          marginTop: "15px"
        }}
      >
        <h2>Class Component with Array Props</h2>

        <h3>Years</h3>

        <ul>
          {
            years.map((year, index) => (
              <li key={index}>
                {year}
              </li>
            ))
          }
        </ul>

        <h3>Car Information</h3>

        <p>
          <strong>Name :</strong> {carinfo.name}
        </p>

        <p>
          <strong>Location :</strong> {carinfo.location}
        </p>
      </div>
    );
  }
}
export default User;