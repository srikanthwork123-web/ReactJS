import { Component } from "react";

class Student extends Component {

  studentId: number = 101;
  studentName: string = "John Doe";
  age: number = 25;
  address: string = "123 Main St";
  phone: number = 1234567890;
  department: string = "IT";

  studentDetails() {
    console.log(
      `Student name is ${this.studentName} from ${this.department} Department`
    );
  }

  render() {

    return (
      <div>

        <h1>Student Details</h1>

        <p>Student ID: {this.studentId}</p>

        <p>Student Name: {this.studentName}</p>

        <p>Age: {this.age}</p>

        <p>Address: {this.address}</p>

        <p>Phone: {this.phone}</p>

      </div>
    );
  }
}

export interface StudentProps {
  studentId: number;
  studentName: string;
  age: number;
  address: string;
  phone: number;
  department: string;
}

export class Student1 extends Component<StudentProps> {

  render() {
    return (
      <div>
        <h1>Student Details with Props</h1>

        <p>ID: {this.props.studentId}</p>
        <p>Name: {this.props.studentName}</p>
        <p>Age: {this.props.age}</p>
        <p>Address: {this.props.address}</p>
        <p>Phone: {this.props.phone}</p>
        <p>Department: {this.props.department}</p>
      </div>
    );
  }
}

export default Student;