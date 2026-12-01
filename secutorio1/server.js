var express = require('express');
var app = express();
var server = app.listen(3000);
app.use(express.static('public'));
console.log("server running");
var socket = require('socket.io');
var io = socket(server);
const Ajv = require("ajv");
const { string, log } = require('mathjs');
const ajv =new Ajv({     strict:true});
console.log("cunt");
var MAX = 50;
let ender = false;

//const clients ={};
//io.sockets.on('connection', newConnection);

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
/*const testValidate =ajv.compile({type: "object",properties: 
    {foo: {type: "integer"},bar: 
    {type: "string", pattern: "^[a-zA-Z0-9_ ]*$",maxLength: 10}},required: ["foo"],required: ["bar"],additionalProperties: false});
*/
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
const valiTallyCrement =ajv.compile({type: "object",properties: 
    {id: {type: "string", pattern: "^[a-zA-Z0-9_\\- ]*$",maxLength: 23},value: 
    {type: "number", "minimum": 0,
  "maximum": 3}},required: ["id","value"],additionalProperties: false});

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
const valiCirPos =ajv.compile({type: "object",properties: 
    {id: {type: "string",   pattern: "^[a-zA-Z0-9_\\- ]*$",maxLength: 23},y: 
    {type: "number", "minimum": 0, "maximum": 2640},x: 
    {type: "number", "minimum": 0, "maximum": 3960},angle: 
    {type: "number", "minimum": -Math.PI/2, "maximum": Math.PI * (3/2)}
    ,V: 
    {type: "number", "minimum": 0, "maximum": 2}},required: ["id","y","x","angle","V"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
const valiName =ajv.compile({type: "object",properties: 
    {name: {type: "string", pattern: "^[a-zA-Z0-9 ]*$",maxLength: 33}},required: ["name"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////




function getSubsetByValues(obj, targetValues) {
    return Object.fromEntries(
      Object.entries(obj).filter(([key, value]) => targetValues.includes(value))
    );
  }


const myDictionary = {};
const countDictionary = {};
const gloryDic ={};
const secFates = {};
var Glory = [];


///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
io.on('connection', (socket) => 
{//-1 
    socket.emit('leaderSet', { tuple: Glory });
    
    myDictionary[socket.id] = 0;

socket.on('Vow', (data) => {
    if(valiName(data)){
        const g = data.name.replace(/[$%^&`(){}[\]\\@:";'/<>_-]/g, '');
        countDictionary[socket.id] = [100,5,g];
gloryDic[socket.id] = 0;
    }
else{
    delete data;
}


});

    socket.on('hit', (data) => {
        if(valiTallyCrement(data)){
            const g = data.id.replace(/[$%^&`(){}[\]\\:";'/<>]/g, '');
            if(g in myDictionary){
            console.log("win");
            tallyCrement({id: g,value: data.value});
            }
            else{
                delete data;
            }
        }
        else{
delete data;
console.log("wrong");

        }
    });


    if(Object.keys(myDictionary).length < MAX)
{//0


   socket.emit('tableInfo',[secFates,countDictionary]);
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
    socket.on('cirPos',(data) => {

        
       if(valiCirPos(data)){

            
            const g = data.id.replace(/[$%^&`(){}[\]\\:";'/<>]/g, '');
    
if(g in myDictionary){

    
            Sorch({id: g,y: data.y,x: data.x,angle: data.angle,V: data.V});
}else{
    delete data;
}
        }
        else{
delete data;


        }
    });
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

    function Sorch(data)
{//1
   secFates[socket.id] = [data.x,data.y]


    
        const tuprant = Math.floor(data.x/330)+ (13*Math.floor(data.y/330));
        myDictionary[socket.id] = tuprant;
        var closeTab ={};
        if((tuprant% 12) == 0)
{//2
        closeTab = getSubsetByValues(myDictionary,[tuprant,tuprant-12, 
        tuprant+12,tuprant+1,tuprant+13,tuprant-11])
}//2
        else if(tuprant% 11)
{//2
        closeTab = getSubsetByValues(myDictionary,[tuprant,tuprant-12, 
        tuprant+12,tuprant-1,tuprant+11, tuprant-13])
}//2
        else
{//2
        closeTab = getSubsetByValues(myDictionary,[tuprant,tuprant-12, 
        tuprant+12,tuprant-1,tuprant+1,tuprant+13,tuprant+11, tuprant-13,tuprant-11])
}//2
        data.clossy = closeTab;

        
        socket.broadcast.emit('orch',data);     
}//1
}//0
else
{//0
    socket.disconnect(true);
}//0

 ///////////////////////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////////////////////
    function tallyCrement(data)
{//0

    if(countDictionary[socket.id][0]<= 100 - (data.value * 34)){
        console.log(countDictionary[socket.id][0] +"SS");
        
        countDictionary[socket.id][0] += (data.value * 34);
        console.log(countDictionary[socket.id][0] +"SS");
       socket.emit('hoto',{value: (countDictionary[socket.id][0]/100)});
    }
    else{
        console.log("2");
        
        countDictionary[socket.id][0] = 100;
       socket.emit('hoto',{value: (countDictionary[socket.id][0]/100)});
    }
   // countDictionary[socket.id][0]++;

    
  // countDictionary[data.id][0]--;
   if(countDictionary[data.id][0]>0){
    countDictionary[data.id][0] -= (data.value * 34);
io.to(data.id).emit('hoto',{value: (countDictionary[data.id][0]/100)});
   }
   
   if(countDictionary[data.id][0] <= 0)
{//1 
console.log("K");

        gloryDic[socket.id]++;

       // io.emit('remSec', { id: data.id });
        const remSocket = io.sockets.sockets.get(data.id);
        delete gloryDic[data.id];
        Glory = Object.entries(gloryDic).sort(([, valueA], [, valueB]) => valueB - valueA).map(([key, value]) => [`${countDictionary[key][2]}`, value]);
        io.emit('leaderSet', { tuple: Glory });
        delete myDictionary[data.id]
        delete countDictionary[data.id]
        delete secFates[data.id]
        ender = true;
        remSocket.disconnect(true);
     //  const bo = countDictionary[data.id];

       
       // delete gloryDic[bo];

}//1
    else
{//1
        socket.broadcast.emit('undulate', { id: data.id });
}//1
    //console.log(countDictionary[socket.id]);
}//0
    ///////////////////////////////////////////////////////////////////////////////////////////
    console.log(`User connected: ${socket.id}`);
   socket.broadcast.emit('addSec', { id: socket.id });
    // Handle disconnect
    ///////////////////////////////////////////////////////////////////////////////////////////
    socket.on('disconnect', () => {
        if(ender ==true){
        io.emit('remSec', { id: socket.id });
        }
        ender = false;
        console.log("L");
        delete myDictionary[socket.id];delete gloryDic[socket.id];delete countDictionary[socket.id];delete secFates[socket.id];});
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

});//-1
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

setInterval(() => {console.log("Logging every 2 seconds:",countDictionary,Glory);}, 2000);

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////



