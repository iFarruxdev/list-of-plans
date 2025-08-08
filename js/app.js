let form = document.querySelector("form");
let inputValue = document.querySelector("input");
let cards = document.querySelector(".cards");
let modal = document.querySelector(".modal");

let dataInfo = JSON.parse(localStorage.getItem("todos")) || [];
dataInfo.forEach((item) => {
  cards.innerHTML += item.html;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let data = new Date();
  let input = inputValue.value.trim();

  if (input !== "") {
    let id = Date.now();
    let acc = `
      <div class="card" data-id="${id}">
        <button class="noselect"><span class="text">Delete</span>
          <span class="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
              <path d="M24 20.188l-8.315-8.209 8.2-8.282-3.697-3.697-8.212 8.318-8.31-8.203-3.666 3.666 8.321 8.24-8.206 8.313 3.666 3.666 8.237-8.318 8.285 8.203z"></path>
            </svg>
          </span>
        </button>
        
        <p>${input}</p>
        <p class="timesCard">${data.getHours()} : ${data.getMinutes()}</p>

        <button class="select"><span class="text">Confirm</span>
          <span class="icon">
            <svg viewBox="0 0 24 24" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"></path>
            </svg>
          </span>
        </button>
        <div class="time"><i class="fa-regular fa-clock"></i></div>
      </div>`;

    cards.innerHTML += acc;
    inputValue.value = "";
    dataInfo.push({ id, html: acc });
    localStorage.setItem("todos", JSON.stringify(dataInfo));
  }
});
console.log(dataInfo);


document.addEventListener("click", (e) => {
  let deleteBtn = e.target.closest(".noselect");
  let confirmBtn = e.target.closest(".select");

  if (deleteBtn || confirmBtn) {
    let card = (deleteBtn || confirmBtn).closest(".card");
    let cardId = Number(card.getAttribute("data-id"));
    card.remove();
    dataInfo = dataInfo.filter((item) => item.id !== cardId);
    localStorage.setItem("todos", JSON.stringify(dataInfo));
  }

  if (confirmBtn) {
    modal.style.display = "block";
    setTimeout(() => {
      modal.style.display = "none";
    }, 3000);
  }
});