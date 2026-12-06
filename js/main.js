// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Livia's Campus Cafe";
// - Hide note button (#noteBtn): toggle the class d-none on #note,

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
//   change the button text between "Hide note" and "Show note",

noteBtn.addEventListener("click", () => {

    note.classList.toggle("d-none");
    const hidden = note.classList.contains("d-none");

    if (hidden) {
      noteBtn.textContent = "Show note";
      console.log("Note hidden");
    } else {
      noteBtn.textContent = "Hide note";
      console.log("Note shown");
    }
    // and update aria-expanded.
    noteBtn.setAttribute(
        "aria-expanded",
        !hidden
    );

});




// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-bs-theme");

  if (currentTheme === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
    console.log("Dark mode activated");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
    console.log("Light mode activated");
  }
});


// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.

// create price label for free/<$5 items, for price above 5 use the number itself.
function priceLabel(price) {

    if (price === 0) {
        return "Free";
    }
    else if (price < 5) {
        return "Under $5";
    }

    return "$" + price;
}

// -cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).

//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".

//create cards from data.js to html.
function cardHTML(item) {

    return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">

          <h3>${item.title}</h3>

          <p>${item.category}</p>

          <p>${priceLabel(item.price)}</p>

          <button
            type="button"
            class="save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>

        </div>
      </div>
    </div>
  `;
}

// - Draw the cards into #tourList with map and join.
const tourList = document.querySelector("#tourList");

tourList.innerHTML = items
    .map(cardHTML)
    .join("");

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.


const savedIds = [];
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", (event) => {

    const btn = event.target.closest(".save-btn");

    if (!btn) return;

    const id = Number(btn.dataset.id);

    const isSaved = btn.classList.toggle("is-saved");


    btn.textContent = isSaved
        ? "Saved"
        : "Save";

    btn.setAttribute(
        "aria-pressed",
        isSaved
    );

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(
            savedIds.indexOf(id),
            1
        );
    }

    savedCount.textContent = savedIds.length;

});