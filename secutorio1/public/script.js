



removy();
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////


var socket = io.connect('http://localhost:3000');
socket.on('orch', reccy);
socket.on('tableInfo', table);
socket.on('addSec', secAdd);
socket.on('remSec', secRem);
socket.on('undulate', undulate);
socket.on('hoto', hiti);
socket.on('leaderSet', fillBoard)
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
var grid = document.createElement("div");
grid.id = "grid";
ranX = Math.floor(Math.random() * 3400);


ranY = Math.floor(Math.random() * 2100);
ranGridX = ((window.innerWidth/2)-ranX-55);
ranGridY = ((window.innerHeight/2)-ranY-55);
var goAhead = true;
grid.style.width = "3960px";
grid.style.height = "2640px";
grid.style.position="absolute";
document.body.append(grid);
let pilumV = 2000;
let pilumD =0; 
let airborn = false;
var [circ,sword,swordDiv,pilum,RangePerimeter] = setup();
var TABLE = {};
var scepter = {};
var table ={};
let airbornOffx =0;
let airbornOffy =0;
var thrustFin = true;
const greenBar = document.createElement("div");
const stamBar = document.createElement("div");
stamBar.style.backgroundColor = "black";
stamBar.style.width = "310px";
stamBar.style.height = "15px";
stamBar.style.top = "20px";
stamBar.style.left = "5px";
stamBar.style.position = "fixed";
stamBar.style.zIndex="7";
greenBar.style.backgroundColor = "rgb(75, 182, 112)";
greenBar.style.width = "300px";
greenBar.style.height = "5px";
greenBar.style.top = "25px";
greenBar.style.left = "10px";
greenBar.style.position = "fixed";
greenBar.style.zIndex="8";
greenBar.style.transformOrigin = "left";
const stam2Bar = document.createElement("div");
stam2Bar.style.backgroundColor = "black";
stam2Bar.style.width = "350px";
stam2Bar.style.height = "15px";
stam2Bar.style.top = "2px";
stam2Bar.style.left = "5px";
stam2Bar.style.position = "fixed";
stam2Bar.style.zIndex="7";
const RedBar = document.createElement("div");
RedBar.style.backgroundColor = "rgb(255, 0, 60)";
RedBar.style.width = "340px";
RedBar.style.height = "5px";
RedBar.style.top = "7px";
RedBar.style.left = "10px";
RedBar.style.transformOrigin = "left";
RedBar.style.position = "fixed";
RedBar.style.zIndex="8";
document.body.appendChild(stam2Bar);
stam2Bar.append(RedBar);
document.body.appendChild(stamBar);
let pilumHitty = false;
stamBar.append(greenBar);
var vitality = 5;
var canvas = document.createElement("canvas");
canvas.style.position ="absolute";
canvas.width = "3960";
canvas.style.zIndex = "1";
canvas.height = "2640";
var V = 0;
var bingBong = "";
canvas.style.width="3960px"
canvas.style.height="2640px"
var ctx = canvas.getContext("2d");
var toto = 0;

grid.append(canvas);
var vw = document.documentElement.clientWidth;
var vh = document.documentElement.clientHeight;
var dashAb = true;
var x = ranGridX;
var yc =ranY;
var xc =ranX;
var y = ranGridY;
var xp = x;
var yp = y;
var vx = 0;
var vy = 0;
var deltaTime = 0;
var lastTime = 0;
let timeoutID = null;
var startVit = true;
var mosx = 0;
var mosy = 0;
var mouseXSign = 0;
var mouseYSign = 0;
var angle = 0;
var angleHit =0;
var mouseClk = 0;
var secuCounter = 0;


var secondEquip = false;




//const [midspan1,midspan2,midspan3,midspan4,midspan5,midspan6,midspan7,midspan8,midspan9,midspan10,rightspan1,rightspan2,rightspan3,rightspan4,rightspan5,rightspan6,rightspan7,rightspan8,rightspan9,rightspan10] = createLeaderboard();
const dippo = createLeaderboard(); 


creatGrid();


///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function fillBoard(data){

if(data.tuple.length >=10){

for( i = 0; i < 10; i++ ){

dippo[i].textContent = data.tuple[i][0];
dippo[i+10].textContent = data.tuple[i][1];

}
}
else if(data.tuple.length >0){
    for( i = 0; i < data.tuple.length; i++ ){

        dippo[i].textContent = data.tuple[i][0];
        dippo[i+10].textContent = data.tuple[i][1];
        
        }

}

}
///////////////////////////////////////////////////////////////////////////////////////////
function hiti(data)
{//0

    
    RedBar.style.transform = `scaleX(${data.value})`;

}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function secRem(data)
{//0

    

    if(socket.id != data.id)
{//1

    

        const sec= document.getElementById(data.id);
        sec.remove();
    delete table[data.id];



}//1
    else if(socket.id == data.id)
{//1
    goAhead = false;
    const sec= document.getElementById('myself');
    sec.remove();

document.body.innerHTML = '<div id="rectangle" style="   position: fixed;left: 50%; top: 50%;   transform: translate(-50%,-50%);background-color: rgb(0, 255, 21);width: 800px;height: 500px;z-index: 3;"><form id="nameInput" style="   position: fixed;left: 50%; top: 30%;   transform: translate(-50%,-50%);"><input type="text"></form><button id="startButton"   style="   position: fixed;left: 50%; top: 50%;   transform: translate(-50%,-50%);width: 100px;height: 100px;">PLAY AGAIN?</button></div>'
const script1 = document.createElement("script");
script1.textContent = 'var btn = document.getElementById("startButton");btn.addEventListener("click", function() {var script = document.createElement("script");var eventHandler = document.createElement("script");eventHandler.src ="inputHandler.js";script.src = "script.js";document.body.appendChild(script);document.body.appendChild(eventHandler);});';   
document.body.appendChild(script1);
}//1

    
}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function secAdd(data)
{//0

    
    if (!document.getElementById(data.id)) 
{//1
        makeSec(data.id,data.id+"Sword")
        TABLE[data.id] = true;
}


}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function hiting(key,centuri)
{//0
    console.log(centuri);
    
    socket.emit('hit',{id: key, value: centuri});

        const undSec = document.getElementById(key);
        undSec.animate([{ background: "rgb(165,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" },{ background: "rgb(165,42,42)" }], { duration: 800, })   
        TABLE[key]=false;
        setTimeout(() => {TABLE[key] = true;}, 800);


}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function table(data)
{//0

    sendy();



    for(const key in data[0])
{//1

        if(key != socket.id)
{//2

        const org = makeSec(key,key+"Sword")[0];

        org.style.transform = `translate(${data[0][key][0]}px,
        ${data[0][key][1]}px)`;
}//2
            TABLE[key] = true;


}//1

for( const key in data[1]){
 
    if(key != socket.id)
        {//2

 const secNameBox = document.getElementById(key+"^NB");

 console.log(data[1][key][2]);
 
secNameBox.textContent = data[1][key][2];            
        }
}

}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function undulate(data)
{//0
if(socket.id == data.id)
{//
    console.log("kaka");
    
    const undSec = document.getElementById("myself");
    undSec.animate([
        { background: "rgb(165,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" },{ background: "rgb(165,42,42)" }
    ], { duration: 800, })
}//1
else
{//1
    const undSec = document.getElementById(data.id);
    undSec.animate([
        { background: "rgb(165,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" }, { background: "rgb(115,42,42)" }, { background: "rgb(215,42,42)" },{ background: "rgb(165,42,42)" }

    ], { duration: 800, })


}//1

}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
requestAnimationFrame(update);
//update();
/*
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
//const sSecutor = createSecutor();
*/
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function update(currentTime) 
{//0


//gr
   


deltaTime = currentTime - lastTime;
lastTime = currentTime;


if(V>0 && secondEquip == true){
    grid.style.transformOrigin = `${circ.offsetLeft+55}px ${circ.offsetTop+55}px`;


    grid.style.transform = `scale(${1.6/((V+1.6))})`;
    RangePerimeter.style.transform = `scale(${((V+1.1)/1.1)**2})`;

}

    if(goAhead == true)
{//1

    motion();
    if(circ.offsetTop>= 825 &&circ.offsetTop<= 1645&& circ.offsetLeft>= 660 &&circ.offsetLeft<= 1480)
{//2
    
    
    checkIserline();
}//2

    else if(circ.offsetTop>= 250 &&circ.offsetTop<= 850&& circ.offsetLeft>= 2255 &&circ.offsetLeft<= 2850)
{//2
 
    
    checkIerdine();
}//2


    else if(circ.offsetTop>= 1650 &&circ.offsetTop<= 2200&& circ.offsetLeft>= 1925 &&circ.offsetLeft<= 2500)
{//2

    
    checkAmykotine();
}//2
    else
{//2
    sword.style.heig//2ht = "110px";
}//2

    if(vitality < 5 && startVit == true)
{//2
    vitality += 0.01;
    greenBar.style.transform =  `scaleX(${vitality/5})`;
}//2


  
pilumHitDet();
    rotation();
    thrust();




}//1



requestAnimationFrame(update);
 

}//0ddd
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////




///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

function print(G){

}

function thrust()
{//0
    if (mouseClk == 1 && thrustFin == true && vitality >=1 && secondEquip == false) 
{//1
 


socket.emit('test',{foo: 5, bar: "asdasdsad"});

   let animatiun = sword.animate([{ bottom: "0px" }, { bottom: `${100+(20*((V+1)**2))}px` }, {bottom: "0px"  }], { duration: 800, })
    animatiun.onfinish = () => { thrustFin= true;};
thrustFin = false;
        vitality--;
        greenBar.style.transform = `scaleX(${vitality/5})`;
        startVit=false;
     clearTimeout(timeoutID);
        timeoutID = setTimeout(() => {startVit = true;}, 2000);

}//1
else if(mouseClk == 1 && secondEquip==true && airborn == false){

let maxRange = (660*(((V+1.1)/1.1)**2))/2;
let x = mosx*((V+1.6)/1.6)
let y = mosy*((V+1.6)/1.6)

if(Math.sqrt(x**2+y**2)<= maxRange)
{

pilumD = Math.sqrt(x**2+y**2)-203;
let T = Math.abs((pilumD/pilumV)*1000);
airbornOffx = circ.offsetLeft;
airbornOffy = circ.offsetTop;
airborn = true

if(airborn == true){

   let pilumAnimation = pilum.animate([{ bottom: "-74px" }, { bottom: `${pilumD}px` }], { duration: T, fill: "forwards" });

   pilumAnimation.onfinish = () => {

    setTimeout(() => {
     pilumAnimation.cancel();
     pilumHitty = false;
        airborn= false;

      }, 300);
    

};
}
}



}






    if (mouseClk == 0) 
{//1
      
        
        sword.style.bottom = "0px";
}//1
}//0

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function rotation() 
{//0

if(airborn == false){    
    mouseXSign = Math.sign(mosx);
    mouseYSign = Math.sign(mosy);
    if (mouseXSign == 0 && mouseYSign == -1) 
{//1
        angle = 0;
}//1
    if (mouseXSign == 0 && mouseYSign == 1) 
{//1
        angle = Math.PI;
}//1
    if (mouseXSign == 1 && mouseYSign == 0) 
{//1
        angle = Math.PI / 2;
}//1
    if (mouseXSign == -1 && mouseYSign == 0) 
{//1
        angle = -Math.PI / 2;
}//1
    if (mouseXSign == 1 && mouseYSign == -1) 
{//1

        angle = Math.atan(mosx / (Math.abs(mosy)));

}//1
    if (mouseXSign == 1 && mouseYSign == 1) 
{//1

        angle = Math.PI - Math.atan(mosx / (Math.abs(mosy)));

}//1
    if (mouseXSign == -1 && mouseYSign == 1) 
{//1

        angle = Math.PI + Math.atan(Math.abs(mosx) / (mosy));

}//1
    if (mouseXSign == -1 && mouseYSign == -1) 
{//1

        angle = -Math.atan(Math.abs(mosx) / (Math.abs(mosy)));

}//1
    swordDiv.style.transform = "rotate(" + angle.toString() + "rad" + ")";

   angleHit = angle - Math.PI/2;



sendy();
}   
    
}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function motion() 
{//0


  if((xc <3850 &&vx == -0.3) || (vx == 0.3 && xc> 0 ))
{//1

    x += vx * deltaTime;


    
    xc -= vx* deltaTime;
}//1
  if(xc>3850)
{//1
    xc = 3850;
    x = -(3960 - (window.innerWidth/2) - 55);
}//1
    if(xc<0)
{//1
    xc = 0;
    x = (window.innerWidth/2) - 55
}//1

    if((yc <2530 &&vy == -0.3) || (vy == 0.3 && yc> 0 ))
{//1
    y += vy * deltaTime;
         yc -= vy* deltaTime;
}//1
    if(yc>2530)
{//1
    yc = 2530;
    y = -(2640 - (window.innerHeight/2) - 55);
}//1
    if(yc<0)
{//1
    yc = 0;
    y = (window.innerHeight/2) - 55

}//1



if(x!= xp||y != yp)
{//1
   grid.style.left = x.toString() + "px";
    grid.style.top = y.toString() + "px";
   
    circ.style.left = xc.toString() + "px";
    circ.style.top = yc.toString() + "px";
    sendy();
    xp = x;
    yp =y;
}//1
}//0

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function creatGrid() {


   for (let i = 0; i <= 3960; i += 440) {


        for (let j = 0; j <= 2640; j += 440) {
            if((i/440)%2 ==0 && (j/440)%2 != 0 || (i/440)%2 !=0 &&(j/440)%2 ==0){
                ctx.fillStyle = "rgb(108, 157, 66)";
            }
            else{
                ctx.fillStyle = "rgb(122, 167, 76)";
            }
            ctx.fillRect(i,j,440,440)
        }


    }
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function sendy() {
       var data ={
           id: socket.id,
           y: circ.offsetTop,
           x: circ.offsetLeft,
           angle: angle,
           V: V,
       }
   
       socket.emit('cirPos',data);
       exchange();
   
   
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function pilumHitDet(){
if(airborn == true){


            let lolo = Math.sqrt((mosx*(V+1.6)/1.6)**2 +(mosy*(V+1.6)/1.6)**2);
    
    if(Math.cos(angleHit)!=0 && pilumHitty == false){
  
            
        let slope = Math.sin(angleHit)/Math.cos(angleHit);
        for(key in scepter){
    
    
            
            
      
          //  console.log(scepter[key][0]);
            
     //       console.log(airbornOffx-key[0]);
          //  console.log(Math.sqrt(((airbornOffx-scepter[key][0])**2)+(airbornOffy-scepter[key][1])**2)+ "SQRT");
            //console.log(lolo+ "D");
            if(Math.sqrt(((airbornOffx-scepter[key][0])**2)+(airbornOffy-scepter[key][1])**2)-55<= lolo){
       
           
            
                if((scepter[key][1]-airbornOffy)< (slope*(scepter[key][0]-airbornOffx))+220 && (scepter[key][1]-airbornOffy)> (slope*(scepter[key][0]-airbornOffx))-220)
//k
//
     {    

            
//console.log(2);







var B = [airbornOffx,airbornOffy]// position vector from corner to player
var U = [Math.cos(angleHit),Math.sin(angleHit)]; // unit vector of sword
const computedStyle = window.getComputedStyle(pilum);













//const cunt = document.getElementById(key);
var G = [scepter[key][0],scepter[key][1]];// position vector from corner to opp
const P = math.subtract(G,B); // vector from player to opp
var theta = Math.acos(math.dot(P,U)/math.norm(P))//
var PR =  math.multiply(U,math.dot(P,U)); //projection of P onto U the general formula is projB(A) = (A*B)/|B| 
var R = math.norm(math.subtract(PR,P));// vector perpendicular from opp to the axis of sword

var NPR = math.norm(PR);//norm of PR








    

    var L = 258 + (parseInt(computedStyle.bottom,10));









if (R <= 55)
{//5

            
var S = Math.sqrt(55**2 - math.norm(R)**2);
//console.log(L);

if( theta <2 && L >= (NPR - S) && L <= NPR + S + 10 )//&& L <= NPR + S + 76 )
{//6

//console.log("colid");

hiting(key,(2*V)+ (55-R)/55);//(55-R)/55);
pilumHitty = true;

}//6
}//5






















                    

                }//k

            }

        }
    }

}


}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function reccy(data) 
{//0


    const dip = document.getElementById(data.id);
    const dip2 = document.getElementById(data.id+"^SD");
    const dipS = document.getElementById(data.id+"Sword");


 
    
    dip.style.transform = `translate(${data.x}px,${data.y}px)`;

    dip2.style.transform =  `rotate(${data.angle}rad)`      

    if(data.V==0){
  
            dipS.style.transform ="";
          }
          else{
            dipS.style.transformOrigin = 'bottom';
            dipS.style.transform = `scale(${((data.V/4)+1)*1.25},${(data.V+1)*1.25})`;

          }

 
    scepter[data.id]=[data.x,data.y];

    table = data.clossy
    delete table[socket.id]
    exchange();



    
};//RECCYEND //0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function exchange()
{//0
    var B = [circ.offsetLeft,circ.offsetTop]// position vector from corner to player
    var U = [Math.cos(angleHit),Math.sin(angleHit)]; // unit vector of sword
    const computedStyle = window.getComputedStyle(sword);

    if(V ==0)
{//1
   

    
    for(const key in table)
{//2

    if(key != socket.id){
        
            const cunt = document.getElementById(key);
            var G = [scepter[key][0],scepter[key][1]];// position vector from corner to opp
            const P = math.subtract(G,B); // vector from player to opp
            var theta = Math.acos(math.dot(P,U)/math.norm(P))//
            var PR =  math.multiply(U,math.dot(P,U)); //projection of P onto U the general formula is projB(A) = (A*B)/|B| 
            var R = math.norm(math.subtract(PR,P));// vector perpendicular from opp to the axis of sword

            var NPR = math.norm(PR);//norm of PR
            if(TABLE[key] == true)
{//3
        

            
        
        if( theta < 2 && NPR - 55 <= L <= NPR +55 + 76)
{//4 
 
     
                
                var RR = R-9.2 ;
                var L = 55 + (parseInt(computedStyle.bottom,10));



            

                var Yallign = 32.20467109;




    if (R <= 55)
{//5

    var S = Math.sqrt(55**2 - math.norm(R)**2);
    if(L >= (NPR - S) && L <= NPR + S + 76 )
{//6

    hiting(key,(55-R)/55);


}//6
}//5
else if (R <= 64.2)
{//5
    var S = Math.sqrt(55**2 - math.norm(RR)**2);
    if(L-12.1 >= (NPR - S) && L <= NPR + S + 76 )
{//6
    hiting(key,(55-RR)/55);

}//6

    

}//5

}//4   
        
        
}//3
}//2
}
}//1
else
{//1 


    for(const key in table)
{//2
        
            const cunt = document.getElementById(key);
            var G = [scepter[key][0],scepter[key][1]];// position vector from corner to opp
            const P = math.subtract(G,B); // vector from player to opp
            var theta = Math.acos(math.dot(P,U)/math.norm(P))//
            var PR =  math.multiply(U,math.dot(P,U)); //projection of P onto U the general formula is projB(A) = (A*B)/|B| 
            var R = math.norm(math.subtract(PR,P));// vector perpendicular from opp to the axis of sword
            var NPR = math.norm(PR);//norm of PR
            if(TABLE[key] == true)
{//3
    const Xscale = ((V/4)+1)*1.25;
    const Yscale = (V+1)*1.25;

    var sRR = R-((9.2)*Xscale) ;
     var LL = ((110*Yscale)-55) + parseInt(computedStyle.bottom,10);
        if( theta < 2 && NPR - 55 <= LL <= NPR +55 + (76*Yscale))
{//4 

var sRR = R-(9.2*Xscale);
if(R<=55)
{//5
    
    var S = Math.sqrt(55**2 - math.norm(R)**2);
    if(LL >= (NPR - S) && LL <= NPR + S + (76*Yscale) ){
        hiting(key,(55-R)/55);
    }
  
}//5
else if(R<= 55+(9.2*Xscale))
{
    var S = Math.sqrt(55**2 - math.norm(sRR)**2);
    if(LL-(12.1*Yscale) >= (NPR - S) && LL <= NPR + S + (76*Yscale) ){
        hiting(key,(55-RR)/55);
    }

}
}//4   
        
        
}//3
}//2

}//1
}//0
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function removy()
{
    let rectanlge = document.getElementById("rectangle");
    let nameInput = document.getElementById("nameInput");
    let startButton = document.getElementById("startButton");
    rectanlge.remove();
    nameInput.remove();
    startButton.remove();

}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function setup(){

    socket.emit('Vow',{name: praenomen});
    const [circle,sword,swordDiv,nameBox,pilum] = makeSec("myself","swordy");



circle.style.left = ranX.toString() + "px";
circle.style.top = ranY.toString() + "px";
circle.style.backgroundColor = "blue";
circle.style.zIndex = "5";
grid.style.left = ranGridX.toString()+"px";
grid.style.top = ranGridY.toString()+"px";
const Iserline = document.createElement("div");
const Ierdine = document.createElement("div");
const Amykotine = document.createElement("div");

sword.style.zIndex = "8";

const Range = document.createElement("div");
Range.className = "circle";
Range.style.width = "660px";
Range.style.position = "absolute";
Range.style.height = "660px";
Range.style.opacity = "0.1";
Range.style.left = "-275px";
Range.style.top= "-275px";
Range.style.zIndex ="1";
Range.style.display = "none";
Range.style.backgroundColor = "yellow";
//Range.style.left = "0px";
//Range.style.top= "0px";
circle.append(Range);


nameBox.textContent = praenomen;
Iserline.className ="iserline";
Ierdine.className ="ierdine";
Amykotine.className ="amykotine";
grid.append(Iserline);
grid.append(Ierdine);
grid.append(Amykotine);
Iserline.style.position="absolute";
Ierdine.style.position="absolute";
Amykotine.style.position="absolute";

Iserline.style.zIndex = 4;
Ierdine.style.zIndex = 4;
Amykotine.style.zIndex = 4;

Iserline.style.top = "935px";
Iserline.style.left = "770px";


Ierdine.style.top = "440px";
Ierdine.style.left = "2365px";


Amykotine.style.top = "1870px";
Amykotine.style.left = "2035px";


return [circle,sword,swordDiv,pilum,Range];
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function checkIerdine(){
// coordinate first focus = [2451.17,475.285]
//coordinate second focus = [2778.83,704.715]
var Ploc = [circ.offsetLeft+55, circ.offsetTop+55];
var disF1 = math.norm(math.subtract([2451.17,475.285],Ploc));


var disF2 = math.norm(math.subtract([2778.83,704.715], Ploc));
if(disF1+disF2<=500){

  V = (100-((disF1+disF2)-400))/100;
  sword.style.height = (110*(V+1)*1.25).toString() + "px";
  sword.style.width = (46*((V/4)+1)*1.25).toString() + "px";

  sword.top=  "300px";
  sword.style.left =  (55-((46*((V/4)+1)*1.25)/2)).toString() + "px";
}
else{

    sword.style.height = "110px";
    sword.style.width = "46px";
    sword.style.left="32px";

    
}
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function checkAmykotine(){
// coordinate first focus = [2448.065,1894.635]
//coordinate second focus = [2081.935,2065.365]
var Ploc = [circ.offsetLeft+55, circ.offsetTop+55];
var disF1 = math.norm(math.subtract([2448.065,1894.635],Ploc));


var disF2 = math.norm(math.subtract([2081.935,2065.365], Ploc));
if(disF1+disF2<=460){

 V = (56.02-((disF1+disF2)-403.98))/56.02;
 sword.style.height = (110*(V+1)*1.25).toString() + "px";
 sword.style.width = (46*((V/4)+1)*1.25).toString() + "px";

 sword.top=  "300px";
 sword.style.left =  (55-((46*((V/4)+1)*1.25)/2)).toString() + "px";
}
else{

    
 sword.style.height = "110px";
 sword.style.width = "46px";
 sword.style.left="32px";
}
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////


function   checkIserline(){
// coordinate first focus = [2448.065,1894.635]
//coordinate second focus = [2081.935,2065.365]
var Ploc = [circ.offsetLeft+55, circ.offsetTop+55];
var distance = math.norm(math.subtract([1070,1235],Ploc));


if(distance<=300){

    V = ((300-distance)/300);
    bingBong = `scale(${((V/4)+1)*1.25},${(V+1)*1.25})`;
    sword.style.transformOrigin = 'bottom';
    sword.style.transform = bingBong;

   // translateY(${(110*(V+1)*1.25)-110})`;;
   //sword.style.width = (46*((V/4)+1)*1.25).toString() + "px";

    sword.top=  "300px";
  //  sword.style.left =  (55-((46*((V/4)+1)*1.25)/2)).toString() + "px";
    

//    sword.style.width = (46*V).toString() + "px";
    
}
else{
    sword.style.transform = "scale(1,1)";
    bingBong="";
    V = 0;
   // sword.style.left="32px";

    
}
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
function makeSec(name, swordName){
 
    const circle = document.createElement("div");

    circle.style.left = 0 + "px";
    circle.style.top = 0 + "px";
    circle.className ="circle";
   circle.style.position="absolute";
   circle.style.zIndex = 5;

    circle.id= name;

grid.append(circle);



const swordDiv = document.createElement("div");

swordDiv.id=name+"^SD";
swordDiv .style.width="110px";
swordDiv .style.height= "110px";
swordDiv .style.position="absolute";
swordDiv.style.zIndex = "4";
swordDiv .style.bottom= "0px";
//swordDiv .style.position="absolute";

circle.append(swordDiv );


const sword = document.createElement("div");



sword.className="sword";
sword.style.position="absolute";
sword.style.left="32px";
sword.style.bottom= "0px";
sword.id =swordName ;
swordDiv.append(sword);


const pilum = document.createElement("div");
pilum.className="pilum";
pilum.style.position="absolute";
pilum.style.left="45px";
pilum.style.bottom= "-74px";
pilum.style.display ="none";
swordDiv.append(pilum);



const nameBox = document.createElement("div");
nameBox.id = name+"^NB";
nameBox.style.width = "500px";
nameBox.style.left = "55px";
nameBox.style.transform = "translateX(-50%)";
nameBox.style.height = "20px";
nameBox.style.textAlign = 'center';
nameBox.style.fontFamily =  "Inconsolata, monospace";  
nameBox.style.fontSize = "15px";
nameBox.style.color = "white";
nameBox.style.fontWeight = 500;
nameBox.style.position = "absolute";
nameBox.style.top = "20px";

nameBox.style.zIndex = "3";
circle.append(nameBox);

  //  secuCounter++;
return [circle,sword,swordDiv,nameBox,pilum];
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

function createLeaderboard(){
    let leadMDiv = document.createElement('div');
    leadMDiv.style.right ="0px";
    leadMDiv.style.width ="260px";
    leadMDiv.style.height ="350px";
    leadMDiv.style.position ="fixed";

  leadMDiv.style.zIndex = 10;

    document.body.appendChild(leadMDiv);


    let leadBackground = document.createElement('div');
    leadBackground.style.right ="0px";
    leadBackground.style.width ="260px";
    leadBackground.style.height ="260px";
    leadBackground.style.opacity = 0.5;
    leadBackground.style.borderRadius = "5px";
    leadBackground.style.position ="absolute";
    leadBackground.style.backgroundColor = "black";
    leadBackground.style.zIndex = 9;
    document.body.appendChild(   leadBackground);
    
  //T
  let leadTop = document.createElement('div');
    leadTop.style.left ="3px";
    leadTop.style.width ="250px";
  leadTop.style.color = "white";
  leadTop.style.fontSize = "35px";
  //leadTop.style.fontFamily = "Arial, sans-serif";
  leadTop.style.fontFamily = "Trajan Pro, sans-serif";  
  leadTop.style.height ="27px";
  leadTop.style.opacity = 1;
 // leadTop.style.textShadow = "4px 0px 2.5px black"//,-0.5px 0px 8px black";
    leadTop.style.fontWeight ="bold";
  
    leadTop.style.textAlign = "center";
  //  leadTop.style.alignItems = "center";
   leadTop.textContent="leaderboard";
    leadTop.style.position ="relative";
  
  
  
    leadMDiv.append(leadTop);
  //1
  let lead1 = document.createElement('div');
    lead1.style.right ="0px";
    lead1.style.width ="260px";

    lead1.style.height ="23px";
    lead1.style.position ="relative";
  
  
  
    leadMDiv.append(lead1);
  //2
    let lead2 = document.createElement('div');
    lead2.style.right ="0px";
    lead2.style.width ="260px";
    lead2.style.height ="23px";
    lead2.style.position ="relative";
  
  
    leadMDiv.append(lead2);
  
  //3
  let lead3 = document.createElement('div');
    lead3.style.right ="0px";
    lead3.style.width ="260px";
    lead3.style.height ="23px";
    lead3.style.position ="relative";
  
  
  
    leadMDiv.append(lead3);
  //4
  let lead4 = document.createElement('div');
    lead4.style.right ="0px";
    lead4.style.width ="260px";
    lead4.style.height ="23px";
    lead4.style.position ="relative";
  
  
  
    leadMDiv.append(lead4);
  //5
  let lead5 = document.createElement('div');
    lead5.style.right ="0px";
    lead5.style.width ="260px";
    lead5.style.height ="23px";
    lead5.style.position ="relative";
  
  
    leadMDiv.append(lead5);
  //6
  let lead6 = document.createElement('div');
    lead6.style.right ="0px";
    lead6.style.width ="260px";
    lead6.style.height ="23px";
    lead6.style.position ="relative";
  
  
  
    leadMDiv.append(lead6);
  
  //7
  let lead7 = document.createElement('div');
    lead7.style.right ="0px";
    lead7.style.width ="260px";
    lead7.style.height ="23px";
    lead7.style.position ="relative";
  
  
    leadMDiv.append(lead7);
  
    //8
    let lead8 = document.createElement('div');
    lead8.style.right ="0px";
    lead8.style.width ="260px";
    lead8.style.height ="23px";
    lead8.style.position ="relative";
  
  
    leadMDiv.append(lead8);
  //9
  let lead9 = document.createElement('div');
    lead9.style.right ="0px";
    lead9.style.width ="260px";
    lead9.style.height ="23px";
    lead9.style.position ="relative";
  
  
  
    leadMDiv.append(lead9);
  //10
  let lead10 = document.createElement('div');
    lead10.style.right ="0px";
    lead10.style.width ="260px";
    lead10.style.height ="23px";
    lead10.style.position ="relative";
  
  
  
  
    leadMDiv.append(lead10);
  //1
  let leftspan1 = document.createElement('span');

  leftspan1.style.fontSize = "25px";
  leftspan1.style.color = "white";
  leftspan1.style.left ="3px";
  //leftspan1.style.fontFamily = "Trajan Pro, sans-serif";  
  
  leftspan1.style.position ="relative";
  
  lead1.append(leftspan1);
  //2
  let leftspan2 = document.createElement('span');

  leftspan2.style.fontSize = "25px";
  leftspan2.style.color = "white";
 // leftspan2.style.fontFamily = "Trajan Pro, sans-serif";  
  
  leftspan2.style.position ="relative";
  leftspan2.style.left ="3px";
  lead2.append(leftspan2);
  
  //3
  let leftspan3 = document.createElement('span');

  leftspan3.style.fontSize = "25px";
  leftspan3.style.color = "white";
 // leftspan3.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan3.style.left ="3px";
  leftspan3.style.position ="relative";
  
  lead3.append(leftspan3);
  //4
  let leftspan4 = document.createElement('span');

  leftspan4.style.fontSize = "25px";
  leftspan4.style.color = "white";
 // leftspan4.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan4.style.left ="3px";
  leftspan4.style.position ="relative";
  
  lead4.append(leftspan4);
  
  //5
  let leftspan5 = document.createElement('span');

  leftspan5.style.fontSize = "25px";
  leftspan5.style.color = "white";
 // leftspan5.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan5.style.left ="3px";
  leftspan5.style.position ="relative";
  
  lead5.append(leftspan5);
  
  //6
  let leftspan6 = document.createElement('span');

  leftspan6.style.fontSize = "25px";
  leftspan6.style.color = "white";
  //leftspan6.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan6.style.left ="3px";
  leftspan6.style.position ="relative";
  
  lead6.append(leftspan6);
  //7
  let leftspan7 = document.createElement('span');

  leftspan7.style.fontSize = "25px";
  leftspan7.style.color = "white";
  //leftspan7.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan7.style.left ="3px";
  leftspan7.style.position ="relative";
  
  lead7.append(leftspan7);
  //8
  let leftspan8 = document.createElement('span');

  leftspan8.style.fontSize = "25px";
  leftspan8.style.color = "white";
  //leftspan8.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan8.style.left ="3px";
  leftspan8.style.position ="relative";
  
  lead8.append(leftspan8);
  //9
  let leftspan9 = document.createElement('span');

  leftspan9.style.fontSize = "25px";
  leftspan9.style.left ="3px";
  leftspan9.style.color = "white";
 // leftspan9.style.fontFamily = "Cinzel, sans-serif";  
  
  leftspan9.style.position ="relative";
  
  lead9.append(leftspan9);
  //10 
  let leftspan10 = document.createElement('span');

  leftspan10.style.fontSize = "25px";
  leftspan10.style.color = "white";
  //leftspan10.style.fontFamily = "Trajan Pro, sans-serif";  
  leftspan10.style.left ="3px";
  leftspan10.style.position ="relative";
  
  lead10.append(leftspan10);
  leftspan1.textContent = "I"
  leftspan2.textContent = "II"
  leftspan3.textContent = "III"
  leftspan4.textContent = "IIII"
  leftspan5.textContent = "V"
  leftspan6.textContent = "VI"
  leftspan7.textContent = "VII"
  leftspan8.textContent = "VIII"
  leftspan9.textContent = "VIIII"

  leftspan1.style.fontFamily = "Cinzel, sans-serif";  
  leftspan2.style.fontFamily = "Cinzel, sans-serif";  
  leftspan3.style.fontFamily = "Cinzel, sans-serif";  
  leftspan4.style.fontFamily = "Cinzel, sans-serif";  
  leftspan5.style.fontFamily = "Cinzel, sans-serif";  
  leftspan6.style.fontFamily = "Cinzel, sans-serif";  
  leftspan7.style.fontFamily = "Cinzel, sans-serif";  
  leftspan8.style.fontFamily = "Cinzel, sans-serif";  
  leftspan9.style.fontFamily = "Cinzel, sans-serif";  
  leftspan10.style.fontFamily = "Cinzel, sans-serif";  


  leftspan2.style.letterSpacing = "-3px"
  leftspan3.style.letterSpacing = "-3px"
  leftspan4.style.letterSpacing = "-3px"
  leftspan6.style.letterSpacing = "-4px"
  leftspan7.style.letterSpacing = "-5px"
  leftspan9.style.fontWeight = 400;
  leftspan8.style.letterSpacing = "-5px"
  leftspan9.style.letterSpacing = "-5px"
  leftspan10.textContent = "X"


  //1
  let midspan1 = document.createElement('span');
  midspan1.style.left = "40px"
  midspan1.style.top = "6px"
  midspan1.style.fontSize = "18px";
  midspan1.style.color = "white";
  midspan1.style.fontWeight = 400;
  midspan1.style.fontFamily = "Inconsolata, monospace";  

  midspan1.style.position ="absolute";
  lead1.append(midspan1);
//2
  
  let midspan2 = document.createElement('span');
  midspan2.style.left = "40px"
  midspan2.style.top = "6px"
  midspan2.style.fontSize = "18px";
  midspan2.style.color = "white";
  midspan2.style.fontWeight = 400;
  midspan2.style.fontFamily = "Inconsolata, monospace";  

  midspan2.style.position ="absolute";
  lead2.append(midspan2);
//3
let midspan3 = document.createElement('span');
midspan3.style.left = "40px"
midspan3.style.top = "6px"
midspan3.style.fontSize = "18px";
midspan3.style.color = "white";
midspan3.style.fontWeight = 400;
midspan3.style.fontFamily = "Inconsolata, monospace";  

midspan3.style.position ="absolute";
lead3.append(midspan3);

//4
let midspan4 = document.createElement('span');
  midspan4.style.left = "40px"
  midspan4.style.top = "6px"
  midspan4.style.fontSize = "18px";
  midspan4.style.color = "white";
  midspan4.style.fontWeight = 400;
  midspan4.style.fontFamily = "Inconsolata, monospace";  
  midspan4.style.position ="absolute";
  lead4.append(midspan4);

//5
let midspan5 = document.createElement('span');
  midspan5.style.left = "40px"
  midspan5.style.top = "6px"
  midspan5.style.fontSize = "18px";
  midspan5.style.color = "white";
  midspan5.style.fontWeight = 400;
  midspan5.style.fontFamily = "Inconsolata, monospace";  
  midspan5.style.position ="absolute";
  lead5.append(midspan5);

//6
let midspan6 = document.createElement('span');
  midspan6.style.left = "40px"
  midspan6.style.top = "6px"
  midspan6.style.fontSize = "18px";
  midspan6.style.color = "white";
  midspan6.style.fontWeight = 400;
  midspan6.style.fontFamily = "Inconsolata, monospace";  
  midspan6.style.position ="absolute";
  lead6.append(midspan6);

//7
let midspan7 = document.createElement('span');
  midspan7.style.left = "40px"
  midspan7.style.top = "6px"
  midspan7.style.fontSize = "18px";
  midspan7.style.color = "white";
  midspan7.style.fontWeight = 400;
  midspan7.style.fontFamily = "Inconsolata, monospace";  
  midspan7.style.position ="absolute";
  lead7.append(midspan7);

//8
let midspan8 = document.createElement('span');
  midspan8.style.left = "40px"
  midspan8.style.top = "6px"
  midspan8.style.fontSize = "18px";
  midspan8.style.color = "white";
  midspan8.style.fontWeight = 400;
  midspan8.style.fontFamily = "Inconsolata, monospace";  
  midspan8.style.position ="absolute";
  lead8.append(midspan8);
//9
let midspan9 = document.createElement('span');
  midspan9.style.left = "40px"
  midspan9.style.top = "6px"
  midspan9.style.fontSize = "18px";
  midspan9.style.color = "white";
  midspan9.style.fontWeight = 400;
  midspan9.style.fontFamily = "Inconsolata, monospace";  
  midspan9.style.position ="absolute";
  lead9.append(midspan9);

//10
let midspan10 = document.createElement('span');
midspan10.style.left = "40px"
midspan10.style.top = "6px"
midspan10.style.fontSize = "18px";
midspan10.style.color = "white";
midspan10.style.fontWeight = 400;
midspan10.style.fontFamily = "Inconsolata, monospace";  
midspan10.style.position ="absolute";
lead10.append(midspan10);

//1
  let rightspan1 = document.createElement('span');
  rightspan1.style.right = "2px"
  rightspan1.style.top = "2px"
  rightspan1.style.fontSize = "22px";
  rightspan1.style.color = "white";
  rightspan1.style.fontFamily = "Inconsolata, monospace";  

  rightspan1.style.position ="absolute";
  lead1.append(rightspan1);
//2
let rightspan2 = document.createElement('span');
rightspan2.style.right = "2px"
rightspan2.style.top = "2px"
rightspan2.style.fontSize = "22px";
rightspan2.style.color = "white";
rightspan2.style.fontFamily = "Inconsolata, monospace";  

rightspan2.style.position ="absolute";
lead2.append(rightspan2);
//3
let rightspan3 = document.createElement('span');
rightspan3.style.right = "2px"
rightspan3.style.top = "2px"
rightspan3.style.fontSize = "22px";
rightspan3.style.color = "white";
rightspan3.style.fontFamily = "Inconsolata, monospace";  

rightspan3.style.position ="absolute";
lead3.append(rightspan3);
//4
let rightspan4 = document.createElement('span');
rightspan4.style.right = "2px"
rightspan4.style.top = "2px"
rightspan4.style.fontSize = "22px";
rightspan4.style.color = "white";
rightspan4.style.fontFamily = "Inconsolata, monospace";  

rightspan4.style.position ="absolute";
lead4.append(rightspan4);
//5
let rightspan5 = document.createElement('span');
rightspan5.style.right = "2px"
rightspan5.style.top = "2px"
rightspan5.style.fontSize = "22px";
rightspan5.style.color = "white";
rightspan5.style.fontFamily = "Inconsolata, monospace";  

rightspan5.style.position ="absolute";
lead5.append(rightspan5);
//6
let rightspan6 = document.createElement('span');
rightspan6.style.right = "2px"
rightspan6.style.top = "2px"
rightspan6.style.fontSize = "22px";
rightspan6.style.color = "white";
rightspan6.style.fontFamily = "Inconsolata, monospace";  

rightspan6.style.position ="absolute";
lead6.append(rightspan6);
//7
let rightspan7 = document.createElement('span');
rightspan7.style.right = "2px"
rightspan7.style.top = "2px"
rightspan7.style.fontSize = "22px";
rightspan7.style.color = "white";
rightspan7.style.fontFamily = "Inconsolata, monospace";  

rightspan7.style.position ="absolute";
lead7.append(rightspan7);
//8
let rightspan8 = document.createElement('span');
rightspan8.style.right = "2px"
rightspan8.style.top = "2px"
rightspan8.style.fontSize = "22px";
rightspan8.style.color = "white";
rightspan8.style.fontFamily = "Inconsolata, monospace";  

rightspan8.style.position ="absolute";
lead8.append(rightspan8);
//9
let rightspan9 = document.createElement('span');
rightspan9.style.right = "2px"
rightspan9.style.top = "2px"
rightspan9.style.fontSize = "22px";
rightspan9.style.color = "white";
rightspan9.style.fontFamily = "Inconsolata, monospace";  

rightspan9.style.position ="absolute";
lead9.append(rightspan9);
//10
let rightspan10 = document.createElement('span');
rightspan10.style.right = "2px"
rightspan10.style.top = "2px"
rightspan10.style.fontSize = "22px";
rightspan10.style.color = "white";
rightspan10.style.fontFamily = "Inconsolata, monospace";  

rightspan10.style.position ="absolute";
lead10.append(rightspan10);
  


return [midspan1,midspan2,midspan3,midspan4,midspan5,midspan6,midspan7,midspan8,midspan9,midspan10,rightspan1,rightspan2,rightspan3,rightspan4,rightspan5,rightspan6,rightspan7,rightspan8,rightspan9,rightspan10];
}
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

