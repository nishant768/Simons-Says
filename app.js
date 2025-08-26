let gameSeq=[];
let userSeq=[];
 
let btn=["yellow","red","green","purple"];

let started=false;
let level=0;

let h3=document.querySelector("h3")
document.addEventListener("keypress",function(){
    if(started==false){
         console.log("game started");
         started=true;


          levelUp();
    
        }

   
    
});

function gameBtnFlash(btn){
   btn.classList.add("flash");
   setTimeout(function(){
    btn.classList.remove("flash");
   },250);
}
function userBtnFlash(btn){
   btn.classList.add("userflash");
   setTimeout(function(){
    btn.classList.remove("userflash");
   },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    //randomButton choose karenge to wahi flash hoga
    //ham array banaye color nam se to 0 1 2 3 pe kuch color he to hame ussi ko access karke hame flash karwana he or wo hamko rand indx nam se ayega or usike element ko hame bhezna he
    //chalo
    let randIdx=Math.floor(Math.random()*(3-0+1)+0);//hame 0-3 tak dega//Math.random()*(3-0+1)+0) it means Math.random()*max-min+1)+min
    let randColor=btn[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    console.log(randIdx);
    console.log(randColor);
    console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameBtnFlash(randBtn);

};
function checkAns(idx){
    console.log("current LEvel",level);
    
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
           
        }
    else{
        h3.innerHTML=`Game Over!, Youre Score is <b> ${level}</b> `;
        document.querySelector("body").style.backgroundColor="rgba(202, 50, 75, 1)";
        
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";
             

        },500);
            let img = document.getElementById("gameover-img");
        img.style.display = "block";

        // Play audio
        let audio = document.getElementById("gameAudio");
        audio.play();

        // Jab audio khatam ho jaye tab image hide karke reset karna
        audio.onended = function() {
           
          h3.innerText=`To play again, press Enter Key`;
           
        }
         function handleKeyPress() {
            img.style.display = "none";
            audio.pause();
            audio.currentTime = 0; // restart karein
            
            document.removeEventListener("keypress", handleKeyPress);
        }
         
        document.addEventListener("keypress", handleKeyPress);
         reset();
 
    }
}

function userbtnPress(){
    console.log(this);
    let btn=this;
    userBtnFlash(btn);

    userColor=this.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);

}

let allbtn=document.querySelectorAll(".btn");
for(let btn of allbtn){
    btn.addEventListener("click",userbtnPress);
}

function reset()
{
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
    setTimeout(function(){
//    document.getElementById("gameover-img").style.display = "none";
           
   },1000);
    
    
}

 