function sendMessage(){

let text = document.getElementById("textInput").value;

fetch("https://flask-backend-28zc.onrender.com/api/message",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({text:text})

})
.then(res=>res.json())
.then(data=>{
document.getElementById("result").innerText=data.response;
});

}