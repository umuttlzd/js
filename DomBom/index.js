const button = document.getElementById("btn");
const ul = document.getElementById("list");

function silBtn(btn) {
  btn.parentElement.remove();
}

button.addEventListener("click", function () {
  const text = document.getElementById("inpt").value;

  const b = document.createElement('div');
  b.innerHTML = `
    <div class="card1">
      <h4 class="txt">${text}</h4>
      <button onclick="silBtn(this)" id="delete">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  `;

  ul.appendChild(b);
  document.getElementById("inpt").value = "";
});