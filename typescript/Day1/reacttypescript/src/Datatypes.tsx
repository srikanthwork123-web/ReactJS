
export default function Datatypes() {
let name: string = "Alice"; // Explicitly defining name as a string
let phone: number = 30;       // Explicitly defining age as a number
let male: boolean = true; // Explicitly defining isStudent as a boolean
console.log(name, phone, male); // Output: Alice 30 true
  return (
    <div>
      <h1>Datatypes</h1>
      <p>Name: {name}</p>
      <p>Phone: {phone}</p> 
       <p>Male: {male.toString()}</p> 
      </div>
  );
}

// Union Datatypes to get multiple datatypes in a single variable
export function UnionDatatypes() {
 
let cityName: string | number | boolean
 
cityName= "Hyderabad"
cityName = 55;
cityName = true;    
  return (
    <div>
      <h1>Union Datatypes</h1>
       <p>cityName: {cityName.toString()}</p>
      </div>
  );
}

//Any Datatype to get any datatype in a single variable
export function AnyDatatype() {
 
let captain: any
 
captain= "Dhoni"
captain = 45; 
  return (
    <div>
      <h1>Any Datatype</h1>
       <p>Captain: {captain}</p>
      </div>
  );
}
//Object Datatype to get object datatype in a single variable
export function ObjectDatatype() {
 
type fruitType={color:string, price:number, discount:number}
 
let fruit1:fruitType = {
  color: "red",
  price: 10,
  discount: 2
};

let fruit2:fruitType = {
  color: "green",
  price: 20,
  discount: 4
};
  return (
    <div>
      <h1>Object Datatype</h1>
       <p>Fruit Color: {fruit1.color}</p>
       <p>Fruit Price: {fruit1.price}</p>
       <p>Fruit Discount: {fruit1.discount}</p>
       <p>Fruit Color: {fruit2.color}</p>
       <p>Fruit Price: {fruit2.price}</p>
       <p>Fruit Discount: {fruit2.discount}</p>
      </div>
  );
}

//Array Datatype to get array datatype in a single variable
export function ArrayDatatype() {

//Shorthand way to define an array of strings
let fruits1: string[] = ["apple", "banana", "orange"];
let fruits2: string[] | number[] = [1, 2, 3, 4, 5]; // Array of numbers
let fruits3: string[] | number[] = ["apple", "banana", "orange"]; // Array of strings

//Generic way to define an array of strings
let fruits4: Array<string> = ["apple", "banana", "orange"];
let fruits5: Array<string | number> = ["apple", 1, "banana", 2, "orange", 3]; // Array of strings and numbers
let fruits6: Array<string | number | boolean> = ["apple", 1, true, "banana", 2, false, "orange", 3]; // Array of strings, numbers and booleans
let fruits7: Array<string | number | boolean | object> = ["apple", 1, true, {name: "banana"}, 2, false, "orange", 3]; // Array of strings, numbers, booleans and objects
let fruits8:Array<any> = ["apple", 1, true, {name: "banana"}, 2, false, "orange", 3]; // Array of any datatype
return (
    <div>
      <h1>Array Datatype</h1>

      <h4>Shorthand Way</h4>
       <p>Fruits-string: {fruits1.join(", ")}</p>
       <p>Fruits-string | number: {fruits2.join(", ")}</p>
       <p>Fruits-string | number: {fruits3.join(", ")}</p>
        <h4>Generic Way</h4>
       <p>Fruits-string: {fruits4.join(", ")}</p>
       <p>Fruits-string | number: {fruits5.join(", ")}</p>
       <p>Fruits-string | number | boolean: {fruits6.join(", ")}</p>
       <p>Fruits-string | number | boolean | object: {fruits7.join(", ")}</p>
       <p>Fruits-any: {fruits8.join(", ")}</p>
      </div>
  );
}


// Tuples Datatypes to get multiple datatypes in a single variable
export function TuplesDatatype() {
 
let studentdetail: [string, number, boolean]
studentdetail = ["Alice", 25, true];
  return (
    <div>
      <h1>Tuples Datatypes</h1>
       <p>Student Detail: {studentdetail.join(", ")}</p>
      </div>
  );
}

// Function topics to call functions with different datatypes and return types
export function FunctionTopics() {

const addingNumbers = function(c:number, d:number):number{
    return c+d
}

const product1 = (title:string, price:number, discount:boolean)=>{
        return `The product name is ${title} and price is ${price} and discount is ${discount.toString()}`
}

const product2 = (title:string, price:number, discount?:boolean)=>{
        return `The product name is ${title} and price is ${price}`
}

  return (
    <div>
      <h1>Function Topic</h1>
       <p>Sum: {addingNumbers(5, 10)}</p>
       <p>Product1: {product1("Laptop", 1000, false)}</p>
       <p>Product2: {product2("Laptop", 1000)}</p>
        <p>Product3: {product2("Laptop", 1000, true)}</p>
      </div>
  );
}

