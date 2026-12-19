const memoryVoid = document.querySelector(".memory-void");
const shards = document.querySelectorAll(".shard");
// const radio = document.querySelector("#RADIO");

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
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;


    // d. move: put the cam at the new position
    cam.style.left = x + "px";
    cam.style.top = y + "px";

    // e. check: is the camera on the radio object?
    memoryVoid.className = "memory-void";

    for (const shard of shards) {
        if (x === shard.offsetLeft && y === shard.offsetTop) {
            shard.classList.add("big");
            memoryVoid.classList.add("open-" + shard.id);
        } else {
            shard.classList.remove("big");
        }
    }
};