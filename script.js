const getSumBtn = document.createElement("button");
getSumBtn.textContent = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {
    const prices = document.querySelectorAll(".price");
    let total = 0;

    prices.forEach(priceCell => {
        total += parseInt(priceCell.textContent, 10);
    });

    const table = document.querySelector("table");
    const newRow = document.createElement("tr");

    const totalCell = document.createElement("td");
    totalCell.setAttribute("colspan", "2"); // span both columns
    totalCell.textContent = "Total: " + total;

    newRow.appendChild(totalCell);
    table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);


