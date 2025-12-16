var img = document.querySelector("img");
var love = document.querySelector("#love");

img.addEventListener("dblclick", function () {
    love.style.opacity = "0.9";
    love.style.transform = "translate(-50%, -50%) scale(1)";
    love.style.transition = "all 0.4 cubic-bezier(.67,1.07,.7,1.18)";
    
    setTimeout(function(){
        love.style.transform = "translate(-50%, -320%) scale(1) rotate(60deg)";
        
    },800)
    setTimeout(function(){
         love.style.opacity = "0";
    },1000)
    setTimeout(function(){
        love.style.transform = "translate(-50%, -50%) scale(0) rotate(60deg)";
    },1200)
});
