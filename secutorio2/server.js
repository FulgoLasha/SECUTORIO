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
const MAX = 2;
const MAXROOMS = 10000;
const totalMAX = 400000;
const valiTallyCrement =ajv.compile({type: "object",properties: 
    {id: {type: "string", pattern: "^[a-zA-Z0-9_\\- ]*$",maxLength: 23},value: 
    {type: "number", "minimum": 0,
  "maximum": 3}},required: ["id","value"],additionalProperties: false});

///////////////////////////////////////////////////////////////////////////////////////////
const valiPils =ajv.compile({type: "object",properties: 
    {
        amount: {type: "number", "minimum": 0,"maximum": 2},
        box:  {type: "number", "minimum": 0,"maximum": 3}},
        required: ["amount","box"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////
//, "minimum": Math.PI/2, "maximum": Math.PI * (3/2)
const valiCirPos =ajv.compile({type: "object",properties: 
    {id: {type: "string",   pattern: "^[a-zA-Z0-9_\\- ]*$",maxLength: 23},y: 
    {type: "number", "minimum": 0, "maximum": 2640},x: 
    {type: "number", "minimum": 0, "maximum": 3960},angle: 
    {type: "number", "minimum": - Math.PI/2, "maximum": Math.PI * (3/2)}
    ,V: 
    {type: "number", "minimum": 0, "maximum": 2},
    E: {type: "number", "minimum": 0, "maximum": 2},
     },required: ["id","y","x","angle","V","E"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////
const valiThrust =ajv.compile({type: "object",properties: 
    {id: {type: "string",   pattern: "^[a-zA-Z0-9_\\- ]*$",maxLength: 23}
    ,V: {type: "number", "minimum": 0, "maximum": 2}
     },required: ["id","V"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////
const valiHurl =ajv.compile({type: "object",properties: 
    {pilumD: {type: "number", "minimum": 0, "maximum": 1100}
    ,
    T: {type: "number", "minimum": 0, "maximum": 600}
     },required: ["pilumD","T"],additionalProperties: false});
///////////////////////////////////////////////////////////////////////////////////////////
const valiName =ajv.compile({type: "object",properties: 
    {name: {type: "string", pattern: "^[a-zA-Z0-9 ]*$",maxLength: 33},
    scolor: {type: "integer","minimum":1, "maximum":12}},required: ["name","scolor"],additionalProperties: false});
    function getSubsetByValues(obj, targetValues) {
        return Object.fromEntries(
          Object.entries(obj).filter(([key, value]) => targetValues.includes(value))
        );
      }




const ROOMASO=
{
}
const MEMBERCOUNT =
{
    1:0,
    2:0,
    3:0,
    4:0,
    5:0
};



const ENDER ={    
    1:false,
    2:false,
    3:false,
    4:false,
    5:false
};
const PILUMBASKETS =
{
    1:[6,6,6,6],
    2:[6,6,6,6],
    3:[6,6,6,6],
    4:[6,6,6,6],
    5:[6,6,6,6]
};

const MYDICTIONARY =
{
    1:{},
    2:{},
    3:{},
    4:{},
    5:{}
};

const COUNTDICTIONARY =
{
    1:{},
    2:{},
    3:{},
    4:{},
    5:{}
};

const GLORYDIC =
{
    1:{},
    2:{},
    3:{},
    4:{},
    5:{}
};

const SECFATES =
{
    1:{},
    2:{},
    3:{},
    4:{},
    5:{}
};

const GLORY =
{
    1:[],
    2:[],
    3:[],
    4:[],
    5:[]
};
let H= 0;
/*
let ender = false;
let pilumBaskets=[6,6,6,6];

const myDictionary = {};
const countDictionary = {};
const gloryDic ={};
const secFates = {};
var Glory = [];
*/

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
io.on('connection', (socket) => 
{//-1 

    console.log(socket.id);
    
socket.join("hanger");
    let enoughRooms = false;
    for (let key in MEMBERCOUNT) {
        if(MEMBERCOUNT[key]<MAX)
        {
 
            socket.join(key);
    
            enoughRooms = true;
            ROOMASO[socket.id] = key;
            MEMBERCOUNT[key]++;
            break;
        }
        

    }
    if(enoughRooms==false)
        {
            if(Object.keys(MEMBERCOUNT).length< MAXROOMS)
            {
                let nc = Object.keys(MEMBERCOUNT).length+1;
                socket.join(nc);
                ROOMASO[socket.id] = nc;
                MEMBERCOUNT[nc]=1;
                ENDER[nc]=false;
                MYDICTIONARY[nc]={};
                COUNTDICTIONARY[nc]={};
                GLORYDIC[nc]={};
                SECFATES[nc]={};
                GLORY[nc]=[];
            }
        }


      


    io.to(ROOMASO[socket.id]).emit('leaderSet', { tuple: GLORY[ROOMASO[socket.id]],pilBas: PILUMBASKETS[ROOMASO[socket.id]]});

    MYDICTIONARY[ROOMASO[socket.id]][socket.id] = 0;

    socket.on('hurlSen', (data) => 
        {
            if(valiHurl(data))
                {
                
                    socket.to(ROOMASO[socket.id]).emit('hurler',{id:socket.id,pilumD: data.pilumD,T:data.T});
                }
            else{delete data;}
        });

    socket.on('thrustGram', (data) => 
        {
if(valiThrust(data))
{
    socket.to(ROOMASO[socket.id]).emit('thruster',data);

}
else{
    delete data;
}
        });

    socket.on('pilCtr', (data) => {
        if(valiPils(data)){
            PILUMBASKETS[ROOMASO[socket.id]][data.box] -= data.amount;
            socket.to(ROOMASO[socket.id]).emit('pilMinus',data);
        }
        else{
            delete data;
        }



    })



socket.on('Vow', (data) => {
   
    
    
    if(valiName(data)){
        
        socket.to(ROOMASO[socket.id]).emit('colorAdapt',{id:socket.id ,color: data.scolor});
        const g = data.name.replace(/[$%^&`(){}[\]\\@:";'/<>_-]/g, '');
        COUNTDICTIONARY[ROOMASO[socket.id]][socket.id] = [100,5,g,data.scolor];
        GLORYDIC[ROOMASO[socket.id]][socket.id] = 0;
    }
else{
    delete data;
}


});

    socket.on('hit', (data) => {
        if(valiTallyCrement(data)){
            const g = data.id.replace(/[$%^&`(){}[\]\\:";'/<>]/g, '');
            if(g in MYDICTIONARY[ROOMASO[socket.id]]){
           
            tallyCrement({id: g,value: data.value});
            }
            else{
                delete data;
            }
        }
        else{
delete data;


        }
    });


    if(Object.keys(MYDICTIONARY[ROOMASO[socket.id]]).length <= totalMAX)
{//0


   io.to(ROOMASO[socket.id]).emit('tableInfo',{Fates:SECFATES[ROOMASO[socket.id]],CountDiction: COUNTDICTIONARY[ROOMASO[socket.id]]});

//ROOMASO[socket.id]

   //
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
/*socket.on('setup',(data) => {
    if(valiSetup(data)){

            




    }
    else{
delete data;


    }
});*/
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
    
socket.on('cirPos',(data) => {

        
       if(valiCirPos(data)){
   
            
            const g = data.id.replace(/[$%^&`(){}[\]\\:";'/<>]/g, '');
   
    
if(g in MYDICTIONARY[ROOMASO[socket.id]]){

    
            Sorch({id: g,y: data.y,x: data.x,angle: data.angle,V: data.V,E: data.E});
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

    
    
    SECFATES[ROOMASO[socket.id]][socket.id] = [data.x,data.y]



    
        const tuprant = Math.floor(data.x/330)+ (13*Math.floor(data.y/330));
        MYDICTIONARY[ROOMASO[socket.id]][socket.id] = tuprant;
        var closeTab ={};
        if((tuprant% 12) == 0)
{//2
        closeTab = getSubsetByValues(MYDICTIONARY[ROOMASO[socket.id]],[tuprant,tuprant-12, 
        tuprant+12,tuprant+1,tuprant+13,tuprant-11])
}//2
        else if(tuprant% 11)
{//2
        closeTab = getSubsetByValues(MYDICTIONARY[ROOMASO[socket.id]],[tuprant,tuprant-12, 
        tuprant+12,tuprant-1,tuprant+11, tuprant-13])
}//2
        else
{//2
        closeTab = getSubsetByValues(MYDICTIONARY[ROOMASO[socket.id]],[tuprant,tuprant-12, 
        tuprant+12,tuprant-1,tuprant+1,tuprant+13,tuprant+11, tuprant-13,tuprant-11])
}//2
        data.clossy = closeTab;

        
        socket.to(ROOMASO[socket.id]).emit('orch',data);   
        
        
        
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

    if(COUNTDICTIONARY[ROOMASO[socket.id]][socket.id][0]<= 100 - (data.value * 34)){
      
        COUNTDICTIONARY[ROOMASO[socket.id]][socket.id][0] += (data.value * 34);
       io.to(ROOMASO[socket.id]).emit('hoto',{value: (COUNTDICTIONARY[ROOMASO[socket.id]][socket.id][0]/100)});
    }
    else{
    
        
        COUNTDICTIONARY[ROOMASO[socket.id]][socket.id][0] = 100;
       io.to(ROOMASO[socket.id]).emit('hoto',{value: (COUNTDICTIONARY[ROOMASO[socket.id]][socket.id][0]/100)});
    }


    

   if(COUNTDICTIONARY[ROOMASO[socket.id]][data.id][0]>0){
    COUNTDICTIONARY[ROOMASO[socket.id]][data.id][0] -= (data.value * 34);
io.to(data.id).emit('hoto',{value: (COUNTDICTIONARY[ROOMASO[socket.id]][data.id][0]/100)});
   }
   
   if(COUNTDICTIONARY[ROOMASO[socket.id]][data.id][0] <= 0)
{//1 

        GLORYDIC[ROOMASO[socket.id]][socket.id]++;
       //socket.emit('timeToEnd', {});
        io.to(ROOMASO[socket.id]).emit('remSec', { id: data.id });
        const remSocket = io.sockets.sockets.get(data.id);
        delete GLORYDIC[ROOMASO[socket.id]][data.id];
        GLORY[ROOMASO[socket.id]] = Object.entries(GLORYDIC[ROOMASO[socket.id]]).sort(([, valueA], [, valueB]) => valueB - valueA).map(([key, value]) => [`${COUNTDICTIONARY[ROOMASO[socket.id]][key][2]}`, value]);
        io.to(ROOMASO[socket.id]).emit('leaderSet', { tuple: GLORY[ROOMASO[socket.id]] });
        delete MYDICTIONARY[ROOMASO[socket.id]][data.id]
        delete COUNTDICTIONARY[ROOMASO[socket.id]][data.id]
        delete SECFATES[ROOMASO[socket.id]][data.id]
        ENDER[ROOMASO[socket.id]]  = true;
        remSocket.disconnect(true);


       


}//1
    else
{//1
    socket.to(ROOMASO[socket.id]).emit('undulate', { id: data.id });
}//1

}//0
    ///////////////////////////////////////////////////////////////////////////////////////////
   
  socket.to(ROOMASO[socket.id]).emit('addSec', { id: socket.id });
    // Handle disconnect
    ///////////////////////////////////////////////////////////////////////////////////////////
    socket.on('disconnect', () => {
        console.log("G");
     /*   
        if(ENDER[ROOMASO[socket.id]] ==true){
        console.log("P");
        
           }*/
           io.to(ROOMASO[socket.id]).emit('remSec', { id: socket.id });
  
        ENDER[ROOMASO[socket.id]] = false;
        
        delete MYDICTIONARY[ROOMASO[socket.id]][socket.id];delete GLORYDIC[ROOMASO[socket.id]][socket.id];delete COUNTDICTIONARY[ROOMASO[socket.id]][socket.id];delete SECFATES[ROOMASO[socket.id]][socket.id];
        MEMBERCOUNT[ROOMASO[socket.id]]--;
        delete ROOMASO[socket.id];
        
    });

        ///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

});//-1
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////

setInterval(() => {


console.log(SECFATES);



}, 2000);
//////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////


setInterval(() => {


    for (let key in PILUMBASKETS) 
        {

            if(PILUMBASKETS[key]!=[6,6,6,6]){
                if(PILUMBASKETS[key][0]<6){
                    PILUMBASKETS[key][0]++;
                }
                if(PILUMBASKETS[key][1]<6){
                    PILUMBASKETS[key][0]++;
                }
                if(PILUMBASKETS[key][2]<6){
                    PILUMBASKETS[key][0]++;
                }
                if(PILUMBASKETS[key][3]<6){
                    PILUMBASKETS[key][0]++;
                }
        
                io.to(key).emit('incrBask',{newBask: PILUMBASKETS[key]});
                
            }

        }


    
   


}, 30000);
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////



