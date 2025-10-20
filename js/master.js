

let landingpage = document.querySelector(".landingpage");
let imgesarry=["1.jpg","2.jpg","3.jpg","4.jpg"];
// console.log(randmnumber);
setInterval(()=>{
        let randmnumber=Math.floor(Math.random()*imgesarry.length);
landingpage.style.backgroundImage
='url("photo/'+ imgesarry[randmnumber]+'")';
  },5000);
  