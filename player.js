window.addEventListener("load", () => {

/* ===== Birthday Story Typewriter ===== */

const birthdayParagraphs = [
"There are websites that only exist when someone is lonely enough to find them.",

"No search engine indexes them. No link leads there on purpose. They bloom in the small hours of the night, in the quiet space between wanting to talk and having no one to call.",

"The princess discovered the site at 2:17 AM.",

"She wasn’t searching for anything. Her screen had been open to nothing in particular — tabs stacked like unfinished thoughts — when the page replaced itself with a white background and a blinking cursor.",

"No loading bar. No animation.",

"Just a sentence:",

"you are not the first to arrive",

"The apartment was silent except for the low electric hum of the city. The princess leaned closer. The font was wrong. Not modern, not retro, but familiar in the way dreams are familiar. The cursor blinked patiently, waiting.",

"Then a second line appeared.",

"he is already here",

"The speakers crackled.",

"A sound emerged that hadn’t been heard in years: the distant handshake of a dial-up modem, soft and ghostlike, as if remembered by the walls rather than produced by the computer. The air thickened. The temperature dropped just enough to notice.",

"The chat window opened by itself.",

"A username appeared:",

"Prince_Online",

"He didn’t type at first. His name simply pulsed on the screen, glowing faintly like a heartbeat. The princess felt an ache in her chest she couldn’t place — not fear, not relief, but recognition. The sensation of walking into a room and realizing someone has been waiting there longer than you expected.",

"Finally, text arrived.",

"i thought you’d forgotten the door",

"She did not remember typing her reply.",

"i didn’t know there was a door",

"The website brightened. The white background resolved into a crude early-internet interface: beveled buttons, tiled wallpaper, icons that looked hand-drawn. The design was clumsy and sincere, untouched by optimization. It felt built by someone who expected visitors to stay a while.",

"Across the top of the screen ran a navigation bar:",

"HOME | BLOG | GUESTBOOK | EXIT",

"When her cursor hovered over EXIT, the word flickered and rearranged itself:",

"ARE YOU SURE",

"She moved the mouse away.",

"The prince began typing again.",

"this place only opens when both of us are awake",

"The princess laughed under her breath. It sounded absurd. Romantic in the embarrassing, earnest way of early internet declarations. Yet the longer she stared at the screen, the more the apartment receded. The glow of the monitor filled the room with soft blue light that seemed to swallow corners and edges.",

"She clicked ARCHIVE.",

"Thousands of folders spilled open.",

"Each one labeled with a date that hadn’t happened yet.",

"Inside them were conversations. Photographs. Audio files of laughter she recognized instantly as her own. Messages between her and the prince describing days they had not lived, memories that felt real enough to ache.",

"The archive was not a record.",

"It was a promise.",

"The horror arrived slowly.",

"Every folder ended the same way.",

"A final file titled:",

"LAST MESSAGE",

"She opened one.",

"The screen filled with a single line of text:",

"connection lost",

"The apartment lights flickered.",

"Somewhere in the building, a pipe screamed like metal under strain. The princess’s reflection appeared faintly in the monitor — but the version of her in the glass was not typing. It was watching her with an expression she did not recognize.",

"The prince sent another message.",

"don’t open too many",

"Too late.",

"The folders began opening on their own. Dates cascading forward. Futures collapsing into the present. Each LAST MESSAGE flashed across the screen in rapid succession.",

"connection lost",

"connection lost",

"connection lost",

"The site was showing her every possible ending.",

"The realization settled cold and heavy: this place did not exist to predict the future. It existed to consume it. Every time she opened a folder, she fed it a version of her life that would never happen. The website was building itself from stolen tomorrows.",

"The prince’s username flickered.",

"For a moment it disappeared.",

"Panic hit her in a sharp, breathless wave. The idea of the screen going dark — of him vanishing into the same silence as the LAST MESSAGE files — felt unbearable in a way she couldn’t justify.",

"She clicked HOME.",

"The interface reset.",

"Only one icon remained:",

"STAY",

"The cursor hovered. The word pulsed gently, inviting, patient. The apartment had gone completely still. Even the city noise had faded, as if the world outside respected the gravity of the choice.",

"A final message appeared from the prince.",

"if you stay, the site closes everywhere else",

"She understood.",

"This place fed on possibilities. To remain inside it would starve it. No more futures to harvest. No more endings to display. It would become a single, sealed moment — her and him, suspended in an eternal present the site could not drain.",

"A trap.",

"A sanctuary.",

"The princess reached toward the screen. Her fingers brushed warm glass. For a heartbeat she felt another hand meet hers from the other side — not pressure, not texture, but intention. The prince, real and impossible, aligned with her touch.",

"She closed the laptop.",

"Darkness returned to the room.",

"The air rushed back in. The city resumed its hum. Her heart pounded as if she had been running. The computer sat inert on her desk, an ordinary object again.",

"But the loneliness that had led her there was gone.",

"Not solved. Not erased. Simply shared.",

"Across the country, in another house lit by another sleepless screen, the prince exhaled at the same moment. His monitor displayed a blank page and a blinking cursor.",

"A new sentence appeared:",

"connection stable",

"He smiled without knowing why.",

"And somewhere in the invisible architecture of the internet, a small hidden website folded itself neatly closed. Not dead, not hungry, simply waiting for the next two people who might arrive at the same hour, carrying the same ache, ready to build a room that only existed while they both believed in it."


];

let currentParagraph = 0;
let typing = false;

function triggerStorySound(index) {

  console.log("Sound check index:", index);

  const modem = document.getElementById("modemSound");
  if (!modem) {
    console.log("Modem element not found");
    return;
  }

  if (index === 11) {
    console.log("PLAYING MODEM");
    modem.currentTime = 0;
    modem.volume = 0.5;
    modem.play().catch(e => console.log("Play blocked:", e));
  }
}



const container = document.getElementById("storyContainer");
const prompt = document.getElementById("storyPrompt");

function typeParagraph(text, index = 0) {
  triggerStorySound(currentParagraph);

  typing = true;
  container.innerHTML = "";

  typing = true;
  container.innerHTML = "";

  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.textContent = "|";

  function type() {

  if (text.includes("connection lost")) {
  container.classList.add("glitch-red");
  } else {
    container.classList.remove("glitch-red");
  }

  if (index < text.length) {
    container.textContent += text[index];
    index++;
    setTimeout(type, 20);

  } else {

    typing = false;

    // add blinking cursor after paragraph finishes
    container.appendChild(cursor);
  }
  }

  type();
}


function nextParagraph() {

  if (typing) return;

  currentParagraph++;

  if (currentParagraph < birthdayParagraphs.length) {

    container.innerHTML = ""; // clears old cursor
    typeParagraph(birthdayParagraphs[currentParagraph]);

  } else {

    prompt.textContent = "connection stable";
  }
}


/* Activate only when Birthday tab opens */

document.querySelector('[data-tab="birthday"]')?.addEventListener("click", () => {
  currentParagraph = 0;
  typeParagraph(birthdayParagraphs[0]);
  prompt.textContent = "click to continue";
});

prompt.addEventListener("click", nextParagraph);
container.addEventListener("click", nextParagraph);


  /* ===== Desktop Launcher ===== */

document.querySelectorAll(".icon").forEach(icon=>{
  icon.addEventListener("click", ()=>{

    const id = icon.dataset.app;
    const app = document.getElementById(id);

    if(!app) return;

    app.style.display =
      app.style.display === "none" ? "block" : "none";
  });
});


  /* =========================
   TASK TRACKER
========================= */

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
  list.innerHTML = "";

  tasks.forEach((t,i)=>{
    const li = document.createElement("li");
    li.textContent = t.text;

    if(t.done) li.classList.add("done");

    li.onclick = ()=>{
      tasks[i].done = !tasks[i].done;
      save();
      render();
    };

    const del = document.createElement("span");
    del.textContent = "✕";
    del.style.marginLeft = "8px";
    del.onclick = e=>{
      e.stopPropagation();
      tasks.splice(i,1);
      save();
      render();
    };

    li.appendChild(del);
    list.appendChild(li);
  });
}

addBtn.onclick = ()=>{
  const text = input.value.trim();
  if(!text) return;

  tasks.push({text,done:false});
  input.value="";
  save();
  render();
};

/* ===== Drag Task Widget ===== */

(function(){
const w = document.getElementById("taskWidget");
if(!w) return;

let drag=false, offX=0, offY=0;

w.addEventListener("mousedown", e=>{
  drag=true;
  offX=e.clientX-w.offsetLeft;
  offY=e.clientY-w.offsetTop;
});

window.addEventListener("mousemove", e=>{
  if(!drag) return;
  w.style.left=(e.clientX-offX)+"px";
  w.style.top=(e.clientY-offY)+"px";
});

window.addEventListener("mouseup", ()=> drag=false);
})();


render();


/* ===== Sticky Generator ===== */

(function(){

const stack = document.getElementById("noteStack");
if(!stack) return;

const colors = ["yellow","green","blue","purple"];

stack.addEventListener("mousedown", e=>{
  spawnSticky(e.clientX, e.clientY);
});

function spawnSticky(x,y){

const note = document.createElement("div");
note.className = "sticky";

const header = document.createElement("div");
header.className = "sticky-header";

const area = document.createElement("textarea");
area.className = "sticky-area";

note.appendChild(header);
note.appendChild(area);


/* helper text for first note */
if(!window.firstStickyCreated){
  area.value =
`
Left click apps to open them.
Right Click to close them.
They can also be dragged!
`;

  window.firstStickyCreated = true;
}



  const color = colors[Math.floor(Math.random()*colors.length)];
  note.classList.add(color);

  note.style.left = x + "px";
  note.style.top = y + "px";

  note.classList.add("spawn");
document.body.appendChild(note);

setTimeout(()=>{
  note.classList.remove("spawn");
}, 400);


  makeDraggable(note);

  /* right-click delete */

note.addEventListener("contextmenu", e=>{
  e.preventDefault();

  note.classList.add("delete");

  setTimeout(()=>{
    note.remove();
  }, 300);
});

}

/* ===== Right-click close apps ===== */

document.querySelectorAll(".app-window").forEach(win=>{

  win.addEventListener("contextmenu", e=>{
    e.preventDefault();
    win.style.display = "none";
  });

});

/* ===== Sprite Pet Chase ===== */

(function(){

const pet = document.getElementById("pet");
if(!pet) return;

let x = window.innerWidth/2;
let y = window.innerHeight/2;

let vx = 0;
let vy = 0;

let tx = x;
let ty = y;

window.addEventListener("mousemove", e=>{
  tx = e.clientX;
  ty = e.clientY;
});

function animate(){

  const dx = tx - x;
  const dy = ty - y;

  // acceleration toward cursor
  vx += dx * 0.01;
  vy += dy * 0.01;

  // friction (lag feel)
  vx *= 0.85;
  vy *= 0.85;

  x += vx;
  y += vy;

  pet.style.left = x + "px";
  pet.style.top  = y + "px";

  requestAnimationFrame(animate);
}

animate();

})();


/* draggable behavior */

function makeDraggable(note){

  const header = note.querySelector(".sticky-header");

  let drag=false, offX=0, offY=0;

  header.addEventListener("mousedown", e=>{
    drag=true;
    offX=e.clientX-note.offsetLeft;
    offY=e.clientY-note.offsetTop;
  });

  window.addEventListener("mousemove", e=>{
    if(!drag) return;
    note.style.left=(e.clientX-offX)+"px";
    note.style.top=(e.clientY-offY)+"px";
  });

  window.addEventListener("mouseup", ()=> drag=false);
}

})();

/* ===== Desktop Launcher Positioning ===== */

document.querySelectorAll(".icon").forEach(icon=>{

  icon.addEventListener("click", ()=>{

    const id = icon.dataset.app;
    const app = document.getElementById(id);
    if(!app) return;

    const rect = icon.getBoundingClientRect();

    app.style.display = "block";

    // spawn next to icon
    app.style.left = rect.right + 20 + "px";
    app.style.top  = rect.top + "px";

  });

});



/* =========================
   POMODORO WIDGET
========================= */

const clock = document.getElementById("clockText");
const startBtn = document.getElementById("startPom");
const resetBtn = document.getElementById("resetPom");
const widget = document.getElementById("clockWidget");
const alarm = document.getElementById("alarmSound");
const stopBtn = document.getElementById("stopAlarm");
const ring = document.getElementById("progressRing");
const radius = 52;
const circumference = 2 * Math.PI * radius;

ring.style.strokeDasharray = circumference;
ring.style.strokeDashoffset = 0;

function updateRing(){
  const percent = remaining / duration;
  ring.style.strokeDashoffset =
    circumference * (1 - percent);
}


if(!clock || !startBtn || !resetBtn || !widget){
  console.warn("Widget not found in DOM");
  return;
}

/* timer */

let duration = 15 * 60;
let remaining = duration;
let running = false;
let interval = null;

function format(t){
  const m = Math.floor(t/60).toString().padStart(2,"0");
  const s = (t%60).toString().padStart(2,"0");
  return `${m}:${s}`;
}

function update(){
  clock.textContent = format(remaining);
  updateRing();
}



function tick(){
  remaining--;
  if(remaining <= 0){
    clearInterval(interval);
    running = false;
    remaining = 0;
    update();

    const alarm = document.getElementById("alarmSound");
    if(alarm){
      alarm.currentTime = 0;
      alarm.play().catch(()=>{});
    }

    stopBtn.onclick = ()=>{
  if(alarm){
    alarm.pause();
    alarm.currentTime = 0;
  }
};
    return;
  }
  update();
}


startBtn.onclick = ()=>{
  if(running){
    clearInterval(interval);
    running = false;
    startBtn.textContent = "Start";
  } else {
    interval = setInterval(tick,1000);
    running = true;
    startBtn.textContent = "Pause";
  }
};

resetBtn.onclick = ()=>{
  clearInterval(interval);
  running = false;
  remaining = duration;
  startBtn.textContent = "Start";
  update();
};

update();


/* =========================
   DRAGGING
========================= */

let drag=false, offX=0, offY=0;

widget.addEventListener("mousedown", e=>{
  drag=true;
  offX=e.clientX-widget.offsetLeft;
  offY=e.clientY-widget.offsetTop;
});

window.addEventListener("mousemove", e=>{
  if(!drag) return;
  widget.style.left=(e.clientX-offX)+"px";
  widget.style.top=(e.clientY-offY)+"px";
});

window.addEventListener("mouseup", ()=> drag=false);

});


window.addEventListener("DOMContentLoaded", () => {

const marquee = document.getElementById("marquee");

if (marquee) {
  marquee.innerHTML += marquee.innerHTML;

  let pos = 0;

  function scrollMarquee() {
    pos -= 0.5; // speed
    if (Math.abs(pos) >= marquee.scrollWidth / 2) pos = 0;
    marquee.style.transform = `translateX(${pos}px)`;
    requestAnimationFrame(scrollMarquee);
  }

  scrollMarquee();
}


const tracks = [
  { file: "media/music/song1.mp3", name: "300 dreams – After" },
  { file: "media/music/song2.mp3", name: "Code Lyoko – Noam Kaniel" },
  { file: "media/music/song3.mp3", name: "The past and now (LEASE) – Takeshi Abo" }
];

let index = 0;
let playing = false;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const trackName = document.getElementById("trackName");

function loadTrack() {
  audio.src = tracks[index].file;
  trackName.textContent = tracks[index].name;
}

loadTrack();

/* Play / Pause */

function playPause() {
  if (playing) {
    audio.pause();
    playBtn.innerHTML = '<img src="media/play.png">';
  } else {
    audio.play();
    playBtn.innerHTML = '<img src="media/pause.png">';
  }
  playing = !playing;
}

/* Next / Prev */

function next() {
  index = (index + 1) % tracks.length;
  loadTrack();
  audio.play();
  playing = true;
  playBtn.innerHTML = '<img src="media/pause.png">';
}

function prev() {
  index = (index - 1 + tracks.length) % tracks.length;
  loadTrack();
  audio.play();
  playing = true;
  playBtn.innerHTML = '<img src="media/pause.png">';
}

/* Progress bar update */

const timer = document.getElementById("timer");

/* format mm:ss */

function formatTime(t){
  if(!isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60).toString().padStart(2,"0");
  return `${m}:${s}`;
}

/* update progress + timer */

audio.addEventListener("timeupdate", () => {

  if (!audio.duration) return;

  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent;

  timer.textContent =
    formatTime(audio.currentTime) +
    " / " +
    formatTime(audio.duration);

});

/* when metadata loads (fix NaN duration bug) */

audio.addEventListener("loadedmetadata", () => {
  timer.textContent =
    "0:00 / " + formatTime(audio.duration);
});


/* Seek */

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Volume */

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Auto next */

audio.addEventListener("ended", next);

/* Events */

playBtn.addEventListener("click", playPause);
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);

});

/* Tabs */

const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    const target = tab.dataset.tab;

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(target).classList.add("active");

  });
});

window.addEventListener("load", ()=>{

  const audio = document.getElementById("audio");
  if(!audio) return;

  audio.volume = 0;        // start muted
  audio.play().then(()=>{
    audio.volume = 0.1;    // fade to half volume
  }).catch(()=>{
    console.log("Autoplay blocked — waiting for click");

    document.body.addEventListener("click", ()=>{
      audio.volume = 0.1;
      audio.play();
    }, { once:true });
  });

});

window.addEventListener("load", ()=>{

  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("play");
  const volume = document.getElementById("volume");

  if(!audio) return;

  audio.volume = 0.1;
  if(volume) volume.value = 0.1;

  if(playBtn){
    playBtn.querySelector("img").src = "media/pause.png";
  }

  /* try autoplay safely */

  audio.play().catch(()=>{
    // unlock audio without stealing UI click
    document.addEventListener("pointerdown", ()=>{
      audio.play();
    }, { once:true, passive:true });
  });

});

/* ===== Valentine Sarcasm Mode ===== */

window.addEventListener("load", ()=>{

const card = document.getElementById("valentineCard");
const yes = document.getElementById("yesBtn");
const no = document.getElementById("noBtn");
const text = document.getElementById("valQuestion");

if(!card || !yes || !no) return;

let stage = 0;

const lines = [
  "Are you sure? 🤨",
  "That seems like the wrong answer.",
  "I don’t think you understood the question.",
  "PLEASE PLEASE PLEASE PLEASE PLEASE",
  "This is getting embarrassing...",
  "There is only one correct answer ❤️"
];

/* open popup */

document.querySelector("#mailWidget .mail-body")?.addEventListener("click", ()=>{
  card.style.display = "flex";
  stage = 0;
  text.textContent = "Will you be my Valentine? ❤️";
});


no.addEventListener("click", ()=>{

  explodeHearts();

  const box = document.querySelector(".card-inner");
  box.classList.remove("shake");
  void box.offsetWidth;
  box.classList.add("shake");

  stage++;

  if(stage < lines.length-1){

    text.textContent = lines[stage];

  } else {

    text.textContent = "There is only one correct answer ❤️";

    setTimeout(()=>{
      startBossFight();
    }, 800);

  }

});


yes.addEventListener("click", ()=>{

  showVictory();

  text.textContent = "Correct choice 😌❤️";

  document.querySelector(".val-buttons").innerHTML =
    `<button id="closeVal">Close</button>`;

  document.getElementById("closeVal").onclick = ()=>{
    card.style.display = "none";
  };

});

});


function explodeHearts(){

const container = document.getElementById("heartExplosion");
const sting = document.getElementById("stingSound");

if(sting){
  sting.currentTime = 0;
  sting.play().catch(()=>{});
}

for(let i=0;i<20;i++){

  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = "❤️";

  const x = (Math.random()-0.5)*400 + "px";
  const y = (Math.random()-0.5)*400 + "px";

  h.style.left = "50%";
  h.style.top  = "50%";
  h.style.setProperty("--x", x);
  h.style.setProperty("--y", y);

  container.appendChild(h);

  setTimeout(()=> h.remove(), 1000);
}
}

function startBossFight(){

const arena = document.getElementById("bossArena");
const box = document.getElementById("arenaBox");
const playerEl = document.getElementById("player");

arena.style.display = "flex";
box.style.cursor = "none";

/* ===== engine state ===== */

let gameOver = false;
let raf = null;

/* ===== player ===== */

const player = { x:210, y:210, r:8 };

box.onmousemove = e=>{
  if(gameOver) return;

  const r = box.getBoundingClientRect();

  player.x = e.clientX - r.left;
  player.y = e.clientY - r.top;

  player.x = Math.max(player.r, Math.min(420-player.r, player.x));
  player.y = Math.max(player.r, Math.min(420-player.r, player.y));
};

/* ===== bullets ===== */

const bullets = [];
let timer = 0;

function spawn(){

if(gameOver) return;

const speed = 2;
const side = Math.floor(Math.random()*4);

let x,y,vx,vy;

if(side===0){ x=0; y=Math.random()*420; vx=speed; vy=0; }
if(side===1){ x=420; y=Math.random()*420; vx=-speed; vy=0; }
if(side===2){ x=Math.random()*420; y=0; vx=0; vy=speed; }
if(side===3){ x=Math.random()*420; y=420; vx=0; vy=-speed; }

const el = document.createElement("div");
el.className="projectile";
box.appendChild(el);

bullets.push({x,y,vx,vy,r:6,el});
}

/* ===== loop ===== */

function loop(){

if(gameOver) return; // HARD STOP

timer++;

if(timer % 30 === 0) spawn();

/* update bullets */

for(let i=bullets.length-1;i>=0;i--){

const b = bullets[i];

b.x += b.vx;
b.y += b.vy;

const dx = b.x - player.x;
const dy = b.y - player.y;

const hit = b.r + player.r;

if(dx*dx + dy*dy < hit*hit){
  end();
  return;
}

/* cleanup */

if(
  b.x < -b.r ||
  b.x > 420 + b.r ||
  b.y < -b.r ||
  b.y > 420 + b.r
){
  b.el.remove();
  bullets.splice(i,1);
}
}

/* draw */

playerEl.style.left = player.x + "px";
playerEl.style.top  = player.y + "px";

for(const b of bullets){
  b.el.style.left = b.x + "px";
  b.el.style.top  = b.y + "px";
}

raf = requestAnimationFrame(loop);
}

/* ===== end ===== */

function end(){

if(gameOver) return;

gameOver = true;

/* kill loop immediately */

cancelAnimationFrame(raf);

/* remove arena safely */

arena.style.display="none";
box.style.cursor="default";

/* valentine ending */

const ending = document.createElement("div");
ending.className = "valentine-ending";

ending.innerHTML = `
<h2>Destiny wins ❤️</h2>
<p>You were always going to say yes.</p>
<button id="finalYes">Yes ❤️</button>
`;

document.body.appendChild(ending);

document.getElementById("finalYes").onclick = ()=>{
location.reload();
};
}

/* start engine */

loop();
}

window.addEventListener("load", ()=>{

  const mailIcon = document.getElementById("mailIcon");
  const sound = document.getElementById("mailSound");

  if(!mailIcon || !sound){
    console.error("Mail icon or sound missing");
    return;
  }

  /* start locked */

  mailIcon.classList.add("disabled");

  mailIcon.classList.remove("mail-bounce-loop");
  mailIcon.classList.remove("mail-ready");

  /* unlock audio after first user click */

  let audioReady = false;

  function unlockAudio(){
    if(audioReady) return;
    audioReady = true;

    sound.play().then(()=>{
      sound.pause();
      sound.currentTime = 0;
      console.log("Audio unlocked");
    }).catch(()=>{});
  }

  document.addEventListener("pointerdown", unlockAudio, { once:true });

 /* unlock mail after 30 sec */

setTimeout(()=>{

  mailIcon.classList.remove("disabled");

  // change icon
  mailIcon.textContent = "💌";

  // start looping bounce
  mailIcon.classList.add("mail-bounce-loop");
  mailIcon.classList.add("mail-ready");

  if(audioReady){
    sound.currentTime = 0;
    sound.play().catch(()=>{});
  }

  console.log("You got mail ❤️");

}, 30000);


});


function showVictory() {

  const screen = document.getElementById("victoryScreen");
  screen.style.display = "flex";

  // spawn floating hearts
  const interval = setInterval(() => {

    const heart = document.createElement("div");
    heart.className = "victory-heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";

    screen.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);

  }, 150);

  // stop hearts when closed
  document.getElementById("restartBtn").onclick = () => {
    screen.style.display = "none";
    clearInterval(interval);
  };
}
