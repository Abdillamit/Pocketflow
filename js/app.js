const transaction = [];

function render() {
  const list = document.getElementsByName("list")[0];

  list.innerHTML = transaction
    .map(
      (transaction) => `<li>${transaction.desc} - ${transaction.amount}</li>`,
    )
    .join("");
}

document.getElementsByName("form")[0].addEventListener("submit", (event) => {
  event.preventDefault();

  transaction.push({ decs, amount });

  render();
});
