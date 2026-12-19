const shards = document.querySelectorAll(".shard");

const radio = document.querySelector("#RADIO");

// 1. grab the glass from the page
const cam = document.querySelector(".camera");
    
// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;


    // b. update: change x and y
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;

    // c. limit: don't let them leave the void
    if (x < 0) x = 0;
    if (x > window.innerWidth * 0.9 - 100) x = window.innerWidth * 0.9 - 100;
    if (y < 0) y = 0;
    if (y > window.innerHeight * 0.9 - 100) y = window.innerHeight * 0.9 - 100;


    // d. move: put the cam at the new position
    cam.style.left = x + "px";
    cam.style.top = y + "px";

    // e. check: is the camera on the radio object?
    for (const shard of shards) {
        if (x === shard.offsetLeft && y === shard.offsetTop) {
            shard.classList.add("big");
        } else {
            shard.classList.remove("big");
        }
}
};