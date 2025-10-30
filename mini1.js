let count=0;
let button=document.getElementById("clickBtn");
let display=document.getElementById("count");

button.addEventListener("click", ()=>{
    count++;
    display.textContent = count;
});