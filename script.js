const ROCKS = document.getElementsByClassName("rock");
const OBJECTS = document.getElementsByClassName("object");
const BREAK = document.getElementById("break");
const STAGE = document.getElementById("stage")
var style = window.getComputedStyle(document.body);
var time = 0;
var count = false;
var mouseX = 0;
var mouseY = 0;

STAGE.addEventListener("mousemove", setMousePosition);

function setMousePosition(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
}

Array.from(ROCKS).forEach(rock => {
    rock.addEventListener("mousedown", async function () {
                rock.style.cursor = 'url("Assets/Cursors/back21.png"), grabbing';
                count = true;
                BREAK.style.left = mouseX + "px";
                BREAK.style.top = mouseY + "px";
                while (time <= 5) {
                    if (!count) { time = 0; break; }
                    await sleep(1000);
                    time++;
                    TurnDial(BREAK, ((time / 5) * 100), 5);
                }

                if (time >= 5) { broken(rock) }
            });

    rock.addEventListener("mouseup", function () {
                time = 0;
                TurnDial(BREAK, 0, 0);
                count = false;
                rock.style.cursor = 'url("Assets/Cursors/back23.png"), grab';
            });
    rock.addEventListener("mouseleave", function () {
                time = 0;
                TurnDial(BREAK, 0, 0);
                count = false;
                rock.style.cursor = 'url("Assets/Cursors/back23.png"), grab';
            });
});

Array.from(OBJECTS).forEach(object => {
    object.addEventListener("mousedown", async function () {
                object.style.width = '160px';
                object.style.height = '160px';
            });

    object.addEventListener("mouseup", function () {
                object.style.width = '80px';
                object.style.height = '80px';
            });
    object.addEventListener("mouseleave", function () {
                object.style.width = '80px';
                object.style.height = '80px';
            });
});

function broken(rock) {
    var obj = document.getElementById(rock.id + "-obj");
    TurnDial(BREAK, 0, 0);

    obj.style.top = rock.style.top;
    obj.style.left = rock.style.left;
    obj.style.top = rock.style.bottom;
    obj.style.left = rock.style.right;

    rock.style.zIndex = "0";
    rock.style.opacity = "0";
    obj.style.zIndex = "3";
    obj.style.opacity = "1";
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}