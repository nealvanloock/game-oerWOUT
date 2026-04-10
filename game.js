let gameInterval; let timerInterval; let audioEnabled=false;
let playerName='';
const introScreen=document.getElementById('introScreen');
const soundBtn=document.getElementById('soundBtn');
const introBtn=document.getElementById('introBtn');
const nameInput=document.getElementById('playerNameInput');
const startScreen=document.getElementById('startScreen');
const gameContainer=document.getElementById('gameContainer');
const restartScreen=document.getElementById('restartScreen');
const startBtn=document.getElementById('startBtn');
const restartBtn=document.getElementById('restartBtn');
const player=document.getElementById('player');
const scoreEl=document.getElementById('score');
const timerEl=document.getElementById('timer');
const finalScore=document.getElementById('finalScore');
const endMessage=document.getElementById('endMessage');
let score=0,gameOver=false,timeLeft=30; let playerX=window.innerWidth/2-60;

const audio_music=document.getElementById('music');
const audio_good=document.getElementById('goodSound');
const audio_bad=document.getElementById('badSound');
const audio_spawn=document.getElementById('spawnSound');
const audio_warn=document.getElementById('warningSound');
const audio_start=document.getElementById('startSound');
const audio_win=document.getElementById('winSound');
const audio_lose=document.getElementById('loseSound');

const crocImg='croc.png'; const pengImg='peng.png';

soundBtn.onclick=async ()=>{
 const sounds=[audio_music,audio_good,audio_bad,audio_spawn,audio_warn,audio_start,audio_win,audio_lose];
 for(let s of sounds){ s.volume=0.001; try{ await s.play(); }catch{} s.pause(); s.currentTime=0; }
 audioEnabled=true;
 soundBtn.style.display='none'; introBtn.style.display='inline-block';
};

introBtn.onclick=()=>{
 if(nameInput.value.trim()==='') return;
 playerName=nameInput.value.trim();
 introScreen.style.display='none'; startScreen.style.display='flex';
};

startBtn.onclick=()=>{startScreen.style.display='none';startGame();};
restartBtn.onclick=()=>{restartScreen.style.display='none';startGame();};

document.addEventListener('keydown',e=>{
 if(gameOver)return;
 if(e.key==='ArrowLeft')playerX-=25;
 if(e.key==='ArrowRight')playerX+=25;
 playerX=Math.max(0,Math.min(playerX,window.innerWidth-120));
 player.style.left=playerX+'px';
});

function startGame(){
 timeLeft=30; score=0; gameOver=false;
 scoreEl.textContent='Score: '+score;
 timerEl.textContent='Tijd: '+timeLeft;
 gameContainer.style.display='block'; restartScreen.style.display='none';
 if(audioEnabled){ audio_music.play(); audio_start.play(); }
 gameInterval=setInterval(spawnObject,700);
 timerInterval=setInterval(()=>{
   timeLeft--; timerEl.textContent='Tijd: '+timeLeft;
   if(timeLeft===5 && audioEnabled)audio_warn.play();
   if(timeLeft<=0) endGame();
 },1000);
}

function spawnObject(){
 if(gameOver)return;
 if(audioEnabled) audio_spawn.play();
 const obj=document.createElement('img'); obj.classList.add('falling');
 const isCroc=Math.random()<0.5;
 obj.src=isCroc?crocImg:pengImg;
 obj.dataset.type=isCroc?'croc':'peng';
 obj.style.left=Math.random()*(window.innerWidth-80)+'px'; obj.style.top='-100px';
 document.body.appendChild(obj);
 let fallSpeed=4+Math.random()*5;
 const fall=setInterval(()=>{
   if(gameOver){obj.remove();clearInterval(fall);return;}
   obj.style.top=obj.offsetTop+fallSpeed+'px';
   const O=obj.getBoundingClientRect(),P=player.getBoundingClientRect();
   if(O.bottom>=P.top && O.left<P.right && O.right>P.left){
       if(obj.dataset.type==='croc'){score+=10; if(audioEnabled)audio_good.play();}
       else{score-=5; if(audioEnabled)audio_bad.play();}
       scoreEl.textContent='Score: '+score;
       obj.remove();clearInterval(fall);
   }
   if(obj.offsetTop>window.innerHeight){obj.remove();clearInterval(fall);}
 },25);
}

function endGame(){
 gameOver=true;
 clearInterval(gameInterval);
 clearInterval(timerInterval);
 audio_music.pause();
 finalScore.textContent='Je behaalde: '+score+' punten';
 if(score>=100){ endMessage.textContent='Goed gespeeld '+playerName+'. Je hebt het gehaald! Je mag naar het feest komen!'; if(audioEnabled)audio_win.play(); createConfetti(); }
 else{ endMessage.textContent='Spijtig '+playerName+'. Probeer opnieuw!'; if(audioEnabled)audio_lose.play(); }
 gameContainer.style.display='none'; restartScreen.style.display='flex';
}

function createConfetti(){
 for(let i=0;i<80;i++){const c=document.createElement('div'); c.classList.add('confetti'); c.style.left=Math.random()*window.innerWidth+'px'; c.style.background=`hsl(${Math.random()*360},90%,60%)`; document.body.appendChild(c); setTimeout(()=>c.remove(),2000); }
}
