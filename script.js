// JavaScript Events
var btn = document.getElementById('btn');
var colors = ["red", "green", "blue"]
var random = Math.floor( Math.random() * colors.length )
console.log(random)
function styleChanger() {
    for (let i = 0; i < 1; i++) { 
        let random = Math.floor(Math.random() * colors.length);
        btn.style.backgroundColor = colors[random];
        btn.style.color = "white";
        btn.style.borderRadius = "15px";
        btn.style.border = "none";
        btn.style.outline = "none";
        btn.style.padding = "12px";
    }
}
var text = document.getElementById("text");
var p = document.getElementById("p");
text.value = `<p style="color: blue;">This is simple paragraph using events in javascript</p`;
p.innerHTML = text.value;

text.addEventListener("input", function () {
  p.innerHTML = text.value;
});