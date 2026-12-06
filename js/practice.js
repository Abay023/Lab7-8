// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Example of using it (you can delete this line):
// show("Warm-up page is working");

// Task 1: Variables

const name = "Livia";
const city = "Mississauga";
let visits = 0; //Creates a variable called visits and stores the number 0.

visits++; //same as visits = visits + 1;



show(`Hello, ${name} from ${city}. Visits: ${visits}`);


// Task 2: Function and if (ticketLabel)

//Creates a function called ticketLabel while input is age, and output child (<12), adult (12-64), senior (65+)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);
//testing: show tickets label for each aged 8, 30, and 70


// Task 3: Array of places
// an array of 5 cities been included
const places = [
  "Toronto",
  "Mississauga",
  "Montreal",
  "Ottawa",
  "Vancouver"
];

// show numbers of cities in the array, show last place (place start from 0)
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);


//Take each city from the array one by one->display each city
for (const place of places) {
  show(place);
}


// Task 4: Array of objects
// array of objects
const menuItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Tea", category: "Drinks", price: 3 },
  { title: "Cookie", category: "Snacks", price: 2 },
  { title: "Sandwich", category: "Meals", price: 8 }
];

//test each object's title and their price
for (const item of menuItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)

// calculate total price
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total += item.price;
  }

  return total;
}

show(`Total: $${totalPrice(menuItems)}`);