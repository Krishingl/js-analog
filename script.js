let hourhand = document.getElementById('hour')
let minutehand = document.getElementById('minute')
let secondhand = document.getElementById('second')

function updateClock() {
    let now = new Date();
    let second = now.getSeconds();
    let minute = now.getMinutes();
    let hour = now.getHours();

    secondhand.style.transform = `rotate(${second * 6}deg)`;  // 360/60 = 6
    minutehand.style.transform = `rotate(${minute * 6}deg)`;  // 360/60 = 6
    hourhand.style.transform = `rotate(${hour * 30 + minute * 0.5}deg)`; // 360/12=30 + adjust with minutes
}

// run once at start
updateClock();

// update every second
setInterval(updateClock, 1000);


