const aboutBtn = document.getElementById("aboutBtn");
const aboutSection = document.querySelector(".about");
const closeBtn = document.getElementById("closeBtn");

aboutBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    aboutSection.classList.add("active");
});

closeBtn.addEventListener("click", ()=>{
    aboutSection.classList.remove("active");
})