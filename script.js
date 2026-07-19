// Clock System

function updateTime(){

let d = new Date();

let time =
d.getHours() + ":" +
String(d.getMinutes()).padStart(2,"0");


document.getElementById("time").innerHTML=time;

document.getElementById("lockTime").innerHTML=time;

}

setInterval(updateTime,1000);

updateTime();



// Unlock Phone

function unlock(){

document.getElementById("lock").style.display="none";

}




// Open Apps

function openApp(app){

document.querySelectorAll(".appWindow")
.forEach(function(e){

e.style.display="none";

});


document.getElementById(app).style.display="block";

}




// Close Apps

function closeApps(){

document.querySelectorAll(".appWindow")
.forEach(function(e){

e.style.display="none";

});

}




// Calculator

function add(value){

document.getElementById("display").value += value;

}


function calculate(){

let result =
eval(document.getElementById("display").value);


document.getElementById("display").value=result;

}




// Notes Storage

function saveNote(){

let text =
document.getElementById("note").value;


localStorage.setItem("AyushNote",text);


alert("Note Saved ✅");

}


window.onload=function(){

let oldNote =
localStorage.getItem("AyushNote");


if(oldNote){

document.getElementById("note").value=oldNote;

}

}




// Music Button

function playMusic(){

alert("🎵 Playing Music");

}




// Wallpaper Changer

let wallpapers=[

"linear-gradient(135deg,#667eea,#764ba2)",

"linear-gradient(135deg,#11998e,#38ef7d)",

"linear-gradient(135deg,#ff512f,#dd2476)",

"linear-gradient(135deg,#000428,#004e92)"

];


let index=0;


function changeWallpaper(){

index++;


if(index>=wallpapers.length){

index=0;

}


document.querySelector(".home")
.style.background=wallpapers[index];


}
