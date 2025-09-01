const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
	const prices = document.querySelectorAll(".prices");
	let total = 0;
	prices.forEach(priceCell.textContent);
})
const table = document.querySelector("table");
const newRow = document.createElement("tr");
const totalContent = "Total:" + total;
newRow.appendChild(totalcell);
table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);

