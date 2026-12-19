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
    if (x > 520) x = 520;
    if (y < 0) y = 0;
    if (y > 280) y = 280;


    // d. move: put the cam at the new position
    cam.style.left = x + "px";
    cam.style.top = y + "px";

    // e. check: is the camera on the radio object?
    memoryVoid.className = "memory-void";

    /*
    for (const shard of shards) {
        if (x === shard.offsetLeft && y === shard.offsetTop) {
            shard.classList.add("big");
            memoryVoid.classList.add("open-" + shard.id);
        } else {
            shard.classList.remove("big");
        }
    }
    */

    const centerX = x + cam.offsetWidth / 2;
    const centerY = y + cam.offsetHeight / 2;

    for (const shard of shards) {
        const inside =
            centerX >= shard.offsetLeft &&
            centerX <= shard.offsetLeft + shard.offsetWidth &&
            centerY >= shard.offsetTop &&
            centerY <= shard.offsetTop + shard.offsetHeight;

        if (inside) {
            shard.classList.add("big");
            memoryVoid.classList.add("open-" + shard.id);
        } else {
            shard.classList.remove("big");
        }
    }
};