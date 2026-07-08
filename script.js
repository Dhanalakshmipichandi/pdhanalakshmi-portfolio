// Smooth Scrolling
document.querySelectorAll("a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        if(this.getAttribute("href").startsWith("#")){
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

// Card Animation
const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity="1";

card.style.transform="translateY(0px)";

}

});

});

// Welcome Message
window.onload=function(){

console.log("Portfolio Loaded Successfully");

};