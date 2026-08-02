
function EventExamples() {


  return (
    <div style={{ padding: "20px" }}>
      <h1>React Events with TypeScript</h1>

      <hr />

      <h2>1. Basic Event Handling</h2>
      <EventBasic />

      <hr />

      <h2>2. Event Handling with Parameters</h2>
      <EventWithParams />

      <hr />

      <h2>3. Event Handling with Event Object</h2>
      <EventWithEventObj />

      <hr />

      <h2>4. Event Handling with Message</h2>
      <EventWithMessage />
    </div>
  );
}

/* =======================================================
   Example 1 : Basic Event Handling
======================================================= */

function EventBasic() {
  const shoot = (): void => {
    alert("Great Shot!");
  };

  return (
    <button onClick={shoot}>
      Click Me
    </button>
  );
}

/* =======================================================
   Example 2 : Event Handling with Parameters
======================================================= */

function EventWithParams() {
  const shoot = (name: string): void => {
    alert(`Hello ${name}`);
  };

  return (
    <button
      onClick={() => shoot("Koteswar")}
    >
      Click Me
    </button>
  );
}

/* =======================================================
   Example 3 : Event Handling with Event Object
======================================================= */

function EventWithEventObj() {
  const shoot = (
    message: string,
    event: React.MouseEvent<HTMLButtonElement>
  ): void => {
    alert(`${event.type} : ${message}`);

    console.log(event);
  };

  return (
    <button
      onClick={(event) => shoot("Button Clicked", event)}
    >
      Click Me
    </button>
  );
}

/* =======================================================
   Example 4 : Event Handling with Message
======================================================= */

function EventWithMessage() {
  const displayMessage = (
    message: string,
    event: React.MouseEvent<HTMLButtonElement>
  ): void => {
    alert(`Message : ${message}`);

    console.log(event);
  };

  return (
    <button
      onClick={(event) => displayMessage("Welcome to React TypeScript", event)}
    >
      Click Me
    </button>
  );
}

export default EventExamples;