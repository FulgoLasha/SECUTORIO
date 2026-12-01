let equipFlipAllow = false;
var keys = {
  "d": false,
  "a": false,
  "s": false,
  "w": false,
  "Space": false,
  "e": false
};
/*
document.getElementById("endbtny").addEventListener("click", function() {
  console.log("shotoribby");
  
});
*/

addEventListener("keydown", function(e) {

  


  if (e.key == "d") {

    
      keys["d"] = true;
      vx = -0.3;  // Move right when 'd' is pressed
      
  }
  if (e.key == "a") {
      keys["a"] = true;
      vx = 0.3; // Move left when 'a' is pressed
  }
  if (e.key == "s") {
      keys["s"] = true;
    //  console.log(y+"y");
      
    //  if(y >-2220){
        vy = -0.3;
      //  y += vy * deltaTime;
    // }

        // Move down when 's' is pressed
  }
  if (e.key == "w") {

      keys["w"] = true;
      vy = 0.3; // Move up when 'w' is pressed
  }
  if (e.key == " "&& dashAb ==true) {

    keys["Space"] = true;
    if(vitality>=1&& (vy != 0 || vx != 0)){
      vitality--;
      greenBar.style.transform = `scaleX(${vitality/5})`;
      startVit=false;
      clearTimeout(timeoutID);
      timeoutID = setTimeout(() => {startVit = true;}, 2000);
   
   
      if(vx == -0.3 && vy ==0){
        x = x - 165;
        xc = xc + 165;
            }
            else if(vx == -0.3 && vy == -0.3){
              x = x - 117;
              xc = xc + 117;   
              y = y - 117;
              yc = yc + 117; 
            }
            else if(vx == -0.3 && vy == 0.3){
              x = x - 117;
              xc = xc + 117;   
              y = y + 117;
              yc = yc - 117; 
            }  else if(vx == 0.3 && vy ==0){
              x = x + 165;
              xc = xc - 165;
                  }
                  else if(vx == 0.3 && vy == -0.3){
                    x = x + 117;
                    xc = xc - 117;   
                    y = y - 117;
                    yc = yc + 117; 
                  }
                  else if(vx == 0.3 && vy == 0.3){
                    x = x + 117;
                    xc = xc - 117;   
                    y = y + 117;
                    yc = yc - 117; 
                  }
                else if(vy == 0.3 && vx ==0){
              y = y + 165;
              yc = yc - 165;
                  }        else if(vy == -0.3 && vx ==0){
                    y = y - 165;
                    yc = yc + 165;
                        }  
   
   
   
   
    }



    dashAb = false;

}
if (e.key == "e") {
  console.log(equipFlipAllow);
  
  if( equipFlipAllow == false){
  equipFlipAllow = true;
  
secondEquip = !secondEquip;
if(secondEquip == true){
  sword.style.display = "none";
  if(pcount>0){
    equipNumeVal=1;
  pilum.style.display = "block";
  }
  else if(pcount==0){
    equipNumeVal=2;
  }
  RangePerimeter.style.display = "block";
}



else{
  equipNumeVal=0;
  sword.style.display = "block";
  pilum.style.display = "none";
  RangePerimeter.style.display = "none";
  grid.style.transformOrigin = `${circ.offsetLeft+55}px ${circ.offsetTop+55}px`;


    grid.style.transform = `scale(1)`;
    RangePerimeter.style.transform = `scale(1)`;
}


  }
  keys["e"] = true;

    // Move right when 'd' is pressed
  
}
  
});



addEventListener("keyup", function(e) {


  if (e.key == "d") {
      keys["d"] = false;
      if (!keys["a"]) vx = 0;  // Stop moving right if 'a' is not pressed
  }
  if (e.key == "a") {
      keys["a"] = false;
      if (!keys["d"]) vx = 0;  // Stop moving left if 'd' is not pressed
  }
  if (e.key == "s") {
      keys["s"] = false;
      if (!keys["w"]) vy = 0;  // Stop moving down if 'w' is not pressed
  }
  if (e.key == "w") {
      keys["w"] = false;
      if (!keys["s"]) vy = 0;  // Stop moving up if 's' is not pressed
  }
  if (e.key == " ") {
    
    keys["Space"] = false;
    if (!keys["Space"]) dashAb = true;

}

if (e.key == "e") {

if(equipFlipAllow == true){
  equipFlipAllow = false;
}
keys["e"] = false;

 // Stop moving right if 'a' is not pressed
}

});

addEventListener('mousemove', function (e){

  mosx = e.clientX - window.innerWidth/2;
  mosy = e.clientY - window.innerHeight/2;

  


});

addEventListener('mousedown', function (e){

mouseClk = 1;

});
addEventListener('mouseup', function (e){

mouseClk = 0;
  
});

window.addEventListener('wheel', function(e) {
  if (e.ctrlKey) {
    e.preventDefault();
  }
});