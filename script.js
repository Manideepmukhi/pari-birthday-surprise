const screens = ['welcome','reasons','memories','finale'].map(id => document.getElementById(id));
const dots = [...document.querySelectorAll('.progress-dots i')];
let currentScreen = 0;

function showScreen(index){
  currentScreen = index;
  screens.forEach((screen,i)=>{
    screen.classList.toggle('active',i===index);
    screen.style.display=i===index?'flex':'none';
  });
  dots.forEach((dot,i)=>dot.classList.toggle('on',i===index));
  window.scrollTo({top:0,behavior:'smooth'});
}

// Birthday greeting typewriter.
const intro = 'A whole day to celebrate the one and only Pari. 💛';
let char = 0;
const typed = document.getElementById('typed');
(function typeIntro(){
  if(char < intro.length){
    typed.textContent += intro[char++];
    setTimeout(typeIntro,48);
  }
})();

document.getElementById('beginBtn').addEventListener('click',()=>showScreen(1));

const reasons = [
  ['♡','Tum jo bhi chaho, woh sab tumhe mile. ✨'],
  ['🧿','Tumhe kabhi kuch na ho — hamesha safe, healthy aur khush raho. 💛'],
  ['😌','Gussa thoda kam aaye tumhe… bas thoda sa! 😂'],
  ['🏡','Tumhari family hamesha khush, healthy aur saath rahe. ❤️'],
  ['🎓','Tumhari placement jaldi ho jaaye aur dream job mil jaaye! 💼'],
  ['🐶','Tum apna dog shelter khol pao aur dher saare doggos ko pyaar de pao. 🐾']
];
let reasonIndex = 0;

function renderReason(){
  if(reasonIndex >= reasons.length){showScreen(2);return;}
  const [icon,message] = reasons[reasonIndex];
  const card = document.getElementById('reasonCard');
  card.classList.remove('pop');
  void card.offsetWidth;
  card.classList.add('pop');
  const reasonIcon = document.getElementById('reasonIcon');
  if(icon==='flower'){
    reasonIcon.classList.add('allamanda-flower');
    reasonIcon.textContent='';
  }else{
    reasonIcon.classList.remove('allamanda-flower');
    reasonIcon.textContent=icon;
  }
  document.getElementById('reasonText').textContent=message;
  document.getElementById('reasonCount').textContent=`PARI KE LIYE WISH  ·  ${reasonIndex+1} OF ${reasons.length}`;
  reasonIndex++;
  const button=document.getElementById('reasonBtn');
  if(reasonIndex>=reasons.length){button.textContent='See your memories  →';}
}

document.getElementById('reasonBtn').addEventListener('click',renderReason);
renderReason();

// Photo gallery: each caption is written for the actual moment in the photograph.
const memories = [
  ['1000247605.jpg','A little adventure, a lot of memories — and one camera trying to keep up.'],
  ['1000247606.jpg','Retail therapy with the birthday girl. The “just looking” plan never stood a chance.'],
  ['1000247607.jpg','Good food, familiar faces, and the kind of company that makes any outing better.'],
  ['1000247608.jpg','A little red, a little sparkle, and full main-character energy.'],
  ['1000247609.jpg','Sunshine, silly poses, and that unmistakable Pari smile.'],
  ['1000247610.jpg','Proof that the best frames are the ones where we’re simply being ourselves.'],
  ['1000247611.jpg','A busy street, a spontaneous stop, and another story for the memory bank.'],
  ['1000247612.jpg','Night-time conversations hit differently. Some moments don’t need a plan.'],
  ['1000247613.jpg','Two smiles, one frame, and a memory worth keeping close.'],
  ['1000247614.jpg','Same lovely chaos, another angle. Apparently one selfie was not enough.'],
  ['1000247615.jpg','A little outdoor catch-up with your favourite kind of company.'],
  ['1000247616.jpg','A cosy little selfie — because ordinary days deserve a place in the album too.'],
  ['1000247617.jpg','The classic close-up: glasses, smiles, and a moment frozen in time.'],
  ['1000247618.jpg','That cheeky pose deserves its own frame. Never change, Pari.'],
  ['1000247619.jpg','Out and about, collecting memories one random stop at a time.'],
  ['1000247620.jpg','One more campus-day memory to add to the collection.'],
  ['1000247622.jpg','Tiny paws, sleepy eyes, and an absolutely unfair amount of cuteness.'],
  ['1000247624.jpg','Someone clearly decided that this was the perfect nap spot.'],
  ['1000247626.jpg','The peaceful little snooze that makes you want to whisper instead of talk.'],
  ['1000247630.jpg','A professional napper, caught in their natural habitat.'],
  ['1000247632.jpg','A little video-call moment — distance cannot stop the check-ins.'],
  ['1000218121.jpg','A cuddle, a camera, and a four-legged friend stealing the spotlight.'],
  ['1000218410.jpg','A night under the lights with a very important furry companion.'],
  ['1000223200.jpg','A late-night peace sign and a smile that says the day went well.'],
  ['1000224319.jpg','One frame, two happy faces, and absolutely no need for a special occasion.'],
  ['1000226422.jpg','Puppy duty looks good on you. That little face says it all.'],
  ['1000226426.jpg','A gentle hello to the tiny troublemaker. Instant heart-melter.'],
  ['1000226427.jpg','The puppy has your full attention — and honestly, fair enough.'],
  ['1000226894.jpg','A group moment worth keeping: smiles, friends, and a little celebration.'],
  ['1000229748.jpg','A portrait moment for the birthday girl. Simple, sweet, unmistakably you.'],
  ['1000234415.jpg','A candid side profile — quietly iconic without even trying.']
];
const gallery = document.getElementById('gallery');

memories.forEach(([filename,captionText],index)=>{
  const figure=document.createElement('figure');
  figure.className='photo-card';
  figure.style.setProperty('--tilt',`${(index%2===0?-1:1)*(1.2+(index%3)*0.45)}deg`);
  const img=document.createElement('img');
  img.src=`images/${filename}`;
  img.alt=captionText;
  img.loading='lazy';
  const caption=document.createElement('figcaption');
  caption.textContent=captionText;
  figure.append(img,caption);
  gallery.append(figure);
});

document.getElementById('toFinalBtn').addEventListener('click',()=>showScreen(3));
document.getElementById('restartBtn').addEventListener('click',()=>{
  reasonIndex=0;
  renderReason();
  document.getElementById('reasonBtn').textContent='Next wish ♡';
  showScreen(0);
});

// Floating decorative sparkles.
const sparkleLayer=document.getElementById('sparkles');
const symbols=['✦','✧','·','♡'];
for(let i=0;i<28;i++){
  const sparkle=document.createElement('span');
  sparkle.className='sparkle';
  sparkle.textContent=symbols[i%symbols.length];
  sparkle.style.left=`${Math.random()*100}%`;
  sparkle.style.top=`${Math.random()*100}%`;
  sparkle.style.fontSize=`${8+Math.random()*13}px`;
  sparkle.style.animationDelay=`${Math.random()*4}s`;
  sparkleLayer.append(sparkle);
}

showScreen(0);
