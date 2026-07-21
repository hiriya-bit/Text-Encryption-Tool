function encrypt(){

let text=document.getElementById("text").value;
let key=document.getElementById("key").value;
let algo=document.getElementById("algorithm").value;

if(text=="" || key==""){
alert("Enter Text and Key");
return;
}

let result="";

if(algo=="AES"){
result=CryptoJS.AES.encrypt(text,key).toString();
}
else{
result=CryptoJS.DES.encrypt(text,key).toString();
}

document.getElementById("output").value=result;

}

function decrypt(){

let text=document.getElementById("output").value;
let key=document.getElementById("key").value;
let algo=document.getElementById("algorithm").value;

if(text=="" || key==""){
alert("Nothing to decrypt");
return;
}

let result="";

if(algo=="AES"){
result=CryptoJS.AES.decrypt(text,key).toString(CryptoJS.enc.Utf8);
}
else{
result=CryptoJS.DES.decrypt(text,key).toString(CryptoJS.enc.Utf8);
}

document.getElementById("output").value=result;

}

function copyText(){

let output=document.getElementById("output");

output.select();

navigator.clipboard.writeText(output.value);

alert("Copied");

}

function clearText(){

document.getElementById("text").value="";
document.getElementById("key").value="";
document.getElementById("output").value="";

}