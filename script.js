const shards = document.querySelectorAll(".shard");
const cam = document.querySelector(".camera");
const scanTxt = document.querySelector(".scan-text");

const flash = document.querySelector(".flash");
const panels = document.querySelectorAll(".memory-panel");



let scanShard = null;
let scanTimer;
let panelOpen = false;
let scanProgress = 0;

const resetTimers = new Map();



// remember where the camera is (x and y)
let x = 0;
let y = 0;



// check if camera is on a shard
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

// scan shard
function updateShard() {
    const target = getTarget();

    if (target === scanShard) return;



    //camera left shard
    const prevShard = scanShard;

    clearTimeout(scanTimer);

   

    //reset scanned shard if camera leaves
    if (prevShard && prevShard.classList.contains("scanned")) {
        const resetTimer = setTimeout(() => {
            if (getTarget() !== prevShard) {
                prevShard.classList.remove("scanned");
            }

            resetTimers.delete(prevShard);
        }, 3000);

        resetTimers.set(prevShard, resetTimer);
    }



    //cancel reset if camera comes back
    if (target && resetTimers.has(target)) {
        clearTimeout(resetTimers.get(target));
        resetTimers.delete(target);
    }


    // text

    scanShard = target;
    scanProgress = 0;

    if (!target) {
        scanTxt.textContent = "No memory fragment in frame";
        return;
    }

    if (target.classList.contains("scanned")) {
        scanTxt.textContent = "Click to open memory fragment";
        return;
    }

    scanTxt.textContent = "Identifying memory fragment...";



    scanTimer = setTimeout(() => {
        if (getTarget() === target) {
            target.classList.add("scanned");
            scanTxt.textContent = "Memory fragment identified";

            scanTimer = setTimeout (() => {
                if (getTarget() === target) {
                    scanTxt.textContent = "Click to open memory fragment"
                }
            }, 2000)
        }
    }, 5000);
}


// remove blur while scanning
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

            //disable transition when scanning
            image.style.transition = "none";

            if(shard.classList.contains("scanned")) {
                image.style.filter = "blur(0px)";

            } else {

            image.style.filter = `blur(${12 - (12 * scanProgress)}px)`;            
            }

        } else if (

            !shard.classList.contains("scanned")) {
                image.style.transition = "";
                image.style.filter = "blur(12px)";
        }
    });

    requestAnimationFrame(scan);
}

scan();



// when a key is pressed...
document.addEventListener("keydown", function (event) {

    // close panel (ESC)
    if (event.key === "Escape" && panelOpen) {
        panels.forEach(panel => {
            panel.classList.remove("active");
    });

    panelOpen = false;
    scanTxt.textContent = "Click to open memory fragment";

    return;
    }


    // ignore keys that aren't arrows or if a panel is open
    if (panelOpen) return;
    if (!event.key.includes("Arrow")) return;

    event.preventDefault();


    // update: change x and y
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;


    // limit: don't let camera leave the void
    x = Math.max(0, Math.min(x, cam.parentElement.clientWidth - cam.offsetWidth));
    y = Math.max(0, Math.min(y, cam.parentElement.clientHeight - cam.offsetHeight));


    // move: put the cam at the new position
    cam.style.left = x + "px";
    cam.style.top = y + "px";

    updateShard();
});



//open panel when clicked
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