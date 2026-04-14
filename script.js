let totalTime = 8 * 60;

const s1 = document.getElementById("screen1");
const s2 = document.getElementById("screen2");
const s3 = document.getElementById("screen3");
const main = document.getElementById("main");
const end = document.getElementById("end");

const timer = document.getElementById("timer");
const tick = document.getElementById("tick");
const startBtn = document.getElementById("startBtn");

const avatars = document.querySelectorAll(".avatar");
const images = document.querySelectorAll(".avatar img");

const positions = ["a1","a2","a3","a4","a5","a6","a7","a8"];

// date
document.getElementById("datetime").innerText =
  new Date().toLocaleString();

// IMAGE PATH
const avatarStates = Array.from({length:8},(_,i)=>({
  happy:`avatar${i+1}_happy.jpeg`,
  normal:`avatar${i+1}_normal.jpeg`,
  sad:`avatar${i+1}_sad.jpeg`,
  cry:`avatar${i+1}_cry.jpeg`
}));

images.forEach((img,i)=> img.src = avatarStates[i].happy);

// FLOW
setTimeout(()=>{
  s1.classList.remove("active");
  s2.classList.add("active");
},10000);

setTimeout(()=>{
  s2.classList.remove("active");
  s3.classList.add("active");
},20000);

// CLICK START
startBtn.onclick = ()=>{
  s3.classList.remove("active");
  main.style.display="block";
  tick.play();
  startTimer();
};

// TIMER
function startTimer(){
  let interval = setInterval(()=>{

    let min=Math.floor(totalTime/60);
    let sec=totalTime%60;

    timer.innerText =
      String(min).padStart(2,'0')+":"+
      String(sec).padStart(2,'0');

    updateEmotion(min);

    if(sec===0) shuffle();

    if(totalTime>0) totalTime--;
    else{
      clearInterval(interval);
      main.style.display="none";
      end.classList.add("active");
      tick.pause();
    }

  },1000);
}

// EMOTION
function updateEmotion(min){
  let state;

  if(min>=6) state="happy";
  else if(min>=4) state="normal";
  else if(min>=2) state="sad";
  else state="cry";

  images.forEach((img,i)=>{
    img.src = avatarStates[i][state];
    avatars[i].classList.remove("cry");
    if(state==="cry") avatars[i].classList.add("cry");
  });
}

// SHUFFLE
function shuffle(){
  let shuffled=[...positions].sort(()=>Math.random()-0.5);

  avatars.forEach((a,i)=>{
    positions.forEach(p=>a.classList.remove(p));
    a.classList.add(shuffled[i]);
  });
}