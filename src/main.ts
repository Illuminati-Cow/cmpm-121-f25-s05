// CMPM 121 Smelly Code Activity

// This variable keeps track of the counter
let counter = 0;

function setup() {
  const headerLabel = "increment",
    counterLabel = "counter",
    decrementLabel = "decrement",
    resetLabel = "reset";
  // Create the HTML for the counter
  document.body.innerHTML = `
  <h1>CMPM 121 Project</h1>
    <p>Counter: <span id="${counterLabel}">0</span></p>
    <button id="${headerLabel}">Click Me!</button>
    <button id="${decrementLabel}">Decrement</button>
    <button id="${resetLabel}">Reset</button>
  `;

  const increaseButton = document.getElementById(headerLabel);
  const decreaseButton = document.getElementById(decrementLabel);
  const resetButton = document.getElementById(resetLabel);
  const counterElement = document.getElementById(counterLabel);

  if (
    increaseButton === null || decreaseButton === null ||
    resetButton === null || counterElement === null
  ) {
    return;
  }

  increaseButton.addEventListener("click", () => {
    counter++;
    handleCounterClick(counterElement);
  });

  decreaseButton.addEventListener("click", () => {
    counter--;
    handleCounterClick(counterElement);
  });

  resetButton.addEventListener("click", () => {
    counter = 0;
    handleCounterClick(counterElement);
  });
}

function handleCounterClick(counterElement: HTMLElement) {
  counterElement.innerHTML = `${counter}`;
  document.title = "Clicked " + counter;
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
}

function start() {
  // Call setup to initialize the UI
  setup();
}
// Start the counter app
start();
