const input = document.getElementById("input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accEl = document.getElementById("accuracy");
const wordsEl = document.getElementById("words");

const sample =
document.getElementById("sampleText").innerText;

let time = 60;
let timerStarted = false;
let interval;

input.addEventListener("input", () => {

    if(!timerStarted){
        startTimer();
        timerStarted = true;
    }

    moveFish();

    let typed = input.value;

    let correct = 0;

    for(let i=0;i<typed.length;i++){
        if(typed[i] === sample[i]){
            correct++;
        }
    }

    let accuracy =
    Math.round((correct / typed.length) * 100) || 100;

    let words =
    typed.trim().split(/\s+/).length;

    let wpm =
    Math.round(words * (60/(60-time+1)));

    accEl.innerText = accuracy + "%";
    wordsEl.innerText = words;
    wpmEl.innerText = wpm;

});

function startTimer(){

    interval = setInterval(()=>{

        time--;

        timerEl.innerText = time;

        if(time<=0){
            clearInterval(interval);
            input.disabled = true;
        }

    },1000);

}

function moveFish(){

    document.querySelectorAll(".fish").forEach(fish=>{

        let x =
        Math.random()*20 -10;

        let y =
        Math.random()*20 -10;

        fish.style.transform =
        `translate(${x}px,${y}px)`;

    });

}

document.getElementById("restart")
.addEventListener("click",()=>{

location.reload();

});

document.getElementById("theme")
.addEventListener("change",(e)=>{

if(e.target.value==="dark"){
document.body.classList.add("dark");
}
else{
document.body.classList.remove("dark");
}

});