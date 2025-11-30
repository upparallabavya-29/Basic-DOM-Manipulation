let ul = document.querySelector("#itemList");
let btn = document.querySelector("#addBtn");

btn.addEventListener("click", function () {
    let li = document.createElement("li");
    li.innerText = "New Item";
    ul.appendChild(li);

    let allLi = ul.querySelectorAll("li");
    allLi.forEach((item, index) => {
        if ((index + 1) % 2 === 1) {
            item.style.fontWeight = "bold";
            item.style.color = "blue";
        } else {
            item.style.fontStyle = "italic";
            item.style.color = "red";
        }
    });
});
