const message="HAPPY BIRTHDAY AREEBA CHOOZA💜✨.Thankyou for always staying alongside me,Meri itni baatein sunana,Always getting me out of meri soochein😂😂.Allah tumhein zindagi k har maukay par humesha kameeyab karay.May u always stay happy happy jaise rehti ho🤪🤪.Pichla 1 saal has become so memorable for me just bcz of you buhut saari bongiyan maarieen humne.Aur at Last Thankyou for always staying by my side.HAPPY 18TH💛💛";

// SLIDES
function gotoSlide2(){
  document.getElementById('slide1').classList.add('hidden');
  document.getElementById('slide2').classList.remove('hidden');
  document.getElementById('music').play();
}

function gotoSlide3(){
  document.getElementById('slide2').classList.add('hidden');
  document.getElementById('slide3').classList.remove('hidden');

  const popSound=document.getElementById("popSound");
  popSound.currentTime=0; popSound.play();
  const balloons=document.querySelectorAll(".balloon");
  balloons.forEach((b,i)=>{
    setTimeout(()=>{b.classList.add("pop"); setTimeout(()=>b.remove(),500);}, i*100);
  });
}

function gotoSlide4(){
  document.getElementById('slide3').classList.add('hidden');
  document.getElementById('slide4').classList.remove('hidden');
  typeMessage();
}

// TYPE EFFECT
function typeMessage(){
  let i=0, speed=30;
  function typing(){
    if(i < message.length){
      document.getElementById("typedText").innerHTML += message.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// CANDLE BLOW
function blowCandles(){
  const flame=document.getElementById("flame");
  if(flame.style.display!=="none"){
    flame.style.display="none";
    document.getElementById("blowSound").play();
    for(let i=0;i<3;i++){
      confetti({particleCount:250,spread:140,origin:{x:Math.random(),y:0.6}});
    }
    const cake=document.getElementById("cake");
    for(let i=0;i<25;i++){
      const sparkle=document.createElement("div");
      sparkle.className="sparkle";
      sparkle.style.left=(Math.random()*150+50)+"px";
      sparkle.style.top="0px";
      cake.appendChild(sparkle);
      setTimeout(()=>{sparkle.remove()},800);
    }
    document.getElementById("nextBtn").classList.remove("hidden");
  }
}

// MICROPHONE BLOW DETECTION
navigator.mediaDevices.getUserMedia({ audio:true }).then(stream=>{
  const audioContext=new AudioContext();
  const mic=audioContext.createMediaStreamSource(stream);
  const analyser=audioContext.createAnalyser();
  mic.connect(analyser);
  const data=new Uint8Array(analyser.frequencyBinCount);
  function detectBlow(){
    analyser.getByteFrequencyData(data);
    let volume=data.reduce((a,b)=>a+b)/data.length;
    if(volume>65){ blowCandles(); }
    requestAnimationFrame(detectBlow);
  }
  detectBlow();
}).catch(()=>{});