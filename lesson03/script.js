console.log("JavaScript File is Working");

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xhr.onload = function(){
    console.log(xhr.status);
    console.log(xhr.readyState);
}
xhr.onreadystatechange = function(){

}
xhr.send();


let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "https://dog.ceo/api/breeds/image/random");
dogRequest.onload = function(){
    console.log(dogRequest.status)
    console.log(dogRequest.responseText)
}
dogRequest.send();

//1. 
//2.
//3. 404 means file not found (error)
//4. readyState is a method because it goes after a dot