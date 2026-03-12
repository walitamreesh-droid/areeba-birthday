const message="HAPPY BIRTHDAY AREEBA CHOOZA💜✨. Thankyou for always staying alongside me, Meri itni baatein sunana, Always getting me out of meri soochein😂😂. Allah tumhein zindagi k har maukay par humesha kameeyab karay and May U Get Everything Which You Dream Of. May u always stay happy happy jaise rehti ho🤪🤪. Pichla 1 saal has become so memorable for me just bcz of you buhut saari bongiyan maarieen humne. Aur at Last Thankyou for always staying by my side. HAPPY 18TH💛💛";

let candlesBlown = false;

/* SLIDES */
function gotoSlide2(){
    document.getElementById('slide1').classList.add('hidden');
    document.getElementById('slide2').classList.remove('hidden');
    document.getElementById('music').play();
}

function gotoSlide3(){
    document.getElementById('slide2').classList.add('hidden');
    document.getElementById('slide3').classList.remove('hidden');
}

function gotoSlide4(){
    document.getElementById('slide3').classList.add('hidden');
    document.getElementById('slide4').classList.remove('hidden');
    typeMessage();
}

/* MESSAGE TYPING */
function typeMessage(){
    let i = 0;
    function typing(){
        if(i < message.length){
            document.getElementById("typedText").innerHTML += message.charAt(i);
            i++;
            setTimeout(typing, 40);
        }
    }
    typing();
}

/* BLOW CANDLES FUNCTION */
function blowCandles(){
    if(candlesBlown) return;
    candlesBlown = true;

    document.getElementById("flame1").style.display = "none";
    document.getElementById("flame2").style.display = "none";
    document.getElementById("flame3").style.display = "none";
    document.getElementById("blowSound").play();

    confetti({
        particleCount: 300,
        spread: 100,
        origin: { y: 0.6 }
    });

    // Hide manual button and show the path to the message
    document.getElementById("manualBlow").classList.add("hidden");
    document.getElementById("nextBtn").classList.remove("hidden");
}

/* MICROPHONE BLOW DETECTION (Keeping this for Areeba to blow) */
navigator.mediaDevices.getUserMedia({ audio:true }).then(stream => {
    const audioContext = new AudioContext();
    const mic = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    mic.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    function detectBlow(){
        analyser.getByteFrequencyData(data);
        let volume = data.reduce((a,b) => a+b) / data.length;
        if(volume > 65){ // Microphone sensitivity
            blowCandles();
        }
        requestAnimationFrame(detectBlow);
    }
    detectBlow();
}).catch(err => console.log("Mic blocked or not supported"));