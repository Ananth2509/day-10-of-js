let input = document.getElementById("keyInput");
let lastKey = document.getElementById("lastKey");
let pressedKeys = document.getElementById("pressedKeys");

input.addEventListener("keydown", (event) => {
    let key = event.key;
    lastKey.textContent = key;

    // Append the pressed key to the list
    pressedKeys.textContent += key + " ";
});