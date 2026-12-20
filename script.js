// 1. grab the glass from the page
const shards = document.querySelectorAll(".shard");
const cam = document.querySelector(".camera");

const scanTxt = document.querySelector(".scan-text");

const flash = document.querySelector(".flash");
const panels = document.querySelectorAll(".memory-panel");
    
// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

let scanShard = null;
let scanTimer;
let panelOpen = false;
let scanProgress = 0;


// e. check: is the camera on the radio object?
function getTarget() {
    const centerX = x + cam.offsetWidth / 2;
    const centerY = y + cam.offsetHeight / 2;

    return [...shards].find(shard => 
        centerX >= shard.offsetLeft &&
        centerX <= shard.offsetLeft + shard.offsetWidth &&
        centerY >= shard.offsetTop &&
        centerY <= shard.offsetTop + shard.offsetHeight
    );
}

function updateShard() {
    const target = getTarget();

    shards.forEach(shard => {
        shard.classList.toggle("big", shard === target);
    });

    if (target === scanShard) return;
    
    clearTimeout(scanTimer);
    scanShard = target;
    scanProgress = 0;

    if (!target) {
        scanTxt.textContent = "Move using Arrow Keys";
        return;
    }

    if (target.classList.contains("scanned")) {
        scanTxt.textContent = "Click";
        return;
    }

    scanTxt.textContent = "Identifying...";

    scanTimer = setTimeout(() => {
        if (getTarget() === target) {
            target.classList.add("scanned");
            scanTxt.textContent = "Click";
        }
    }, 5000);
}

function scan() {
    if (scanShard && !scanShard.classList.contains("scanned")) {
        scanProgress += 0.0015;

        if (scanProgress > 1) {
            scanProgress = 1;
        }
    }

    shards.forEach (shard => {
        const image = shard.querySelector(".shard-image");

    if (shard === scanShard) {
        image.style.filter = `blur(${12 - (12 * scanProgress)}px)`;
    } else if (
        !shard.classList.contains("scanned")) {
            image.style.filter = "blur(12px)";
        }
    });

    requestAnimationFrame(scan);
}

scan();



// 3. when a key is pressed...
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && panelOpen) {
        panels.forEach(panel => {
            panel.classList.remove("active");
    });

    panelOpen = false;
    scanTxt.textContent = "Click";

    return;
    }


    // a. ignore keys that aren't arrows
    if (panelOpen) return;
    if (!event.key.includes("Arrow")) return;

    event.preventDefault();

    // b. update: change x and y
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;

    // c. limit: don't let them leave the void
    x = Math.max(0, Math.min(x, 520));
    y = Math.max(0, Math.min(y, 280));


    // d. move: put the cam at the new position
    cam.style.left = x + "px";
    cam.style.top = y + "px";

    updateShard();
});



//panels
document.addEventListener("click", function () {
    if (panelOpen) return;
    if (!scanShard) return;
    if (!scanShard.classList.contains("scanned")) return;

    const panel = document.querySelector(
        "#" + scanShard.id + "-PANEL"
    );

    if (!panel) return;

    panelOpen = true;

    //flash
    flash.classList.remove("active");
    void flash.offsetWidth;
    flash.classList.add("active");

    setTimeout(() => {
        panel.classList.add("active");
    }, 100);
});