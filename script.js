const aboutBtn = document.getElementById("aboutBtn");
const aboutSection = document.querySelector(".about");
const closeBtn = document.getElementById("closeBtn");

const albumBtn = document.getElementById("albumBtn")
const albumSection = document.querySelector(".album");
const albumCloseBtn = document.getElementById("albumCloseBtn");

const musicBtn = document.getElementById("musicBtn");
const musicSection = document.querySelector(".musicvid");
const musicCloseBtn = document.getElementById("musicCloseBtn");

const galleryBtn = document.getElementById("galleryBtn");
const gallerySection = document.querySelector(".gallery");
const galleryCloseBtn = document.getElementById("galleryCloseBtn");

aboutBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    aboutSection.classList.add("active");
});

closeBtn.addEventListener("click", ()=>{
    aboutSection.classList.remove("active");
});

albumBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    aboutSection.classList.remove("active");
    albumSection.classList.add("active");
});

albumCloseBtn.addEventListener("click", ()=>{
    albumSection.classList.remove("active");
});

musicBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    musicSection.classList.remove("active");
    musicSection.classList.add("active");
});

musicCloseBtn.addEventListener("click", ()=>{
    musicSection.classList.remove("active");
});

galleryBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    gallerySection.classList.remove("active");
    gallerySection.classList.add("active");
});

galleryCloseBtn.addEventListener("click", ()=>{
    gallerySection.classList.remove("active");
});