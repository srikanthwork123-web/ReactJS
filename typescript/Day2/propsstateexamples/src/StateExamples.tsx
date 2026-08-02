import { Component, useState } from "react";

function StateExamples() {
  return (
    <>
      <h1>React State Examples using TypeScript</h1>

      <hr />
      <BasicCounter />

      <hr />
      <StateCounter />

      <hr />
      <StateClassExample />

      <hr />
      <StateClassInputExample />

      <hr />
      <StateFunctionObject />
    </>
  );
}

export default StateExamples;

/*==========================================================
  Example 1 : Without State
==========================================================*/

function BasicCounter() {
  let count = 0;

  function updateCount(): void {
    count++;
    console.log(count);
  }

  return (
    <div>
      <h2>Counter : {count}</h2>

      <button onClick={updateCount}>Increment</button>
    </div>
  );
}

/*==========================================================
  Example 2 : Function Component State
==========================================================*/

function StateCounter() {
  const [counter, setCounter] = useState<number>(0);

  return (
    <div>
      <h2>Counter : {counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Increment
      </button>
    </div>
  );
}

/*==========================================================
  Example 3 : Class Component State
==========================================================*/

interface CounterState {
  counter: number;
  name: string;
  age: number;
}

class StateClassExample extends Component<object, CounterState> {
  state: CounterState = {
    counter: 0,
    name: "John Doe",
    age: 30,
  };

  render() {
    return (
      <>
        <h2>Counter : {this.state.counter}</h2>

        <h2>Name : {this.state.name}</h2>

        <h2>Age : {this.state.age}</h2>

        <button
          onClick={() =>
            this.setState({
              counter: this.state.counter + 1,
              name: "Koteswar",
              age: 25,
            })
          }
        >
          Change
        </button>
      </>
    );
  }
}

/*==========================================================
  Example 4 : Class Component Input State
==========================================================*/

interface ProductState {
  product: string;
  price: number;
}

class StateClassInputExample extends Component<object, ProductState> {
  state: ProductState = {
    product: "Samsung S26",
    price: 25000,
  };

  constructor(props: object) {
    super(props);

    this.handlePriceChange = this.handlePriceChange.bind(this);
  }

  handlePriceChange(): void {
    const input = document.getElementById(
      "price"
    ) as HTMLInputElement;

    const newPrice = Number(input.value);

    this.setState(
      {
        price: newPrice,
      },
      () => {
        console.log(this.state);
      }
    );
  }

  render() {
    return (
      <>
        <p>Product : {this.state.product}</p>

        <p>Price : {this.state.price}</p>

        <input
          id="price"
          type="number"
          placeholder="Enter Price"
        />

        <button onClick={this.handlePriceChange}>
          Change
        </button>
      </>
    );
  }
}

/*==========================================================
  Example 5 : Object State using useState
==========================================================*/

interface Product {
  pname: string;
  price: number;
}

function StateFunctionObject() {
  const [product, updateProduct] = useState<Product>({
    pname: "Samsung S26 Mobile",
    price: 20000,
  });

  const updatePrice = (): void => {
    const pnameInput = document.getElementById(
      "productname"
    ) as HTMLInputElement;

    const priceInput = document.getElementById(
      "priceval"
    ) as HTMLInputElement;

    updateProduct({
      ...product,
      pname: pnameInput.value,
      price: Number(priceInput.value),
    });
  };

  return (
    <>
      <h2>Product Name : {product.pname}</h2>

      <h2>Price : {product.price}</h2>

      <h2>{JSON.stringify(product)}</h2>

      <input
        id="productname"
        type="text"
        placeholder="Product Name"
      />

      <br />
      <br />

      <input
        id="priceval"
        type="number"
        placeholder="Price"
      />

      <br />
      <br />

      <button onClick={updatePrice}>
        Update
      </button>
    </>
  );
}
