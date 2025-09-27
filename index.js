// We first of all, have to count the number of seconds elapsed
let secondsElapsed = 0;
let interval = null;
const time = document.getElementById("time")     

function padStart(value) {
    return String(value).padStart(2, "0")
}


function setTime(){    // setTimer function lets us know how many seconds have elapsed
    const minutes = Math.floor(secondsElapsed / 60)
    const seconds = secondsElapsed % 60
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`;
}

function timer() {
    secondsElapsed++;
    setTime()
}

function startClock() {
    if (interval) stopClock()
    interval = setInterval(timer, 1000)
}

function stopClock() {
    clearInterval(interval)
}

function resetClock() {
    stopClock()
    secondsElapsed = 0;
    setTime()
}