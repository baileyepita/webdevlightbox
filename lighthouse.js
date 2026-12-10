const fullscreen_array = document.querySelectorAll(".fullscreen");
const lightbox = document.querySelector(".lightbox");
const lightboxClose = document.querySelector(".lightbox__close");
const lightboxNext = document.querySelector(".lightbox__next");
const lightboxPrev = document.querySelector(".lightbox__prev");
const lightboxRef = document.querySelector(".lightbox__ref");
const lightboxCat = document.querySelector(".lightbox__cat");
const imgThumbnail = document.getElementById("imgThumbnail");
const lightboxBlackBg = document.querySelector(".lightbox__box");
const cards_array = document.querySelectorAll(".card")
let showLightBox = false;
let arrayIndex = null;

function checkLightBox(){
  if(showLightBox){
    lightbox.style.display = "none";
    showLightBox = false;
  }else{
    lightbox.style.display="flex";
    showLightBox=true;
  }
}
fullscreen_array.forEach((full_btn, i) => {
  full_btn.addEventListener("click", () => {
    arrayIndex = 1;
    updateDom(arrayIndex);
    checkLightBox();
  });
});
function updateDom(passedIndex){
  imgThumbnail.src = photosArray[passedIndex].imageUrl;
  lightboxRef.textContent = photosArray[passedIndex].reference;
  lightboxCat.textContent = photosArray[passedIndex].category;
}
lightboxClose.addEventListener("click", () => {
  checkLightBox();
});
window.addEventListener("click",(e) => {
  if (
  e.target == lightboxBlackBg ||
  e.target.className === "lightbox__container"||
  e.target.className === "lightbox"
  ){
    lightbox.style.display = "none";
    showLightBox =false;
  }
});
window.addEventListener("keydown",(e) => {
  if (
  e.code === "Escape"
  ){
    lightbox.style.display = "none";
    showLightBox =false;
  }
});
window.addEventListener("keydown",(e) => {
  if (
  e.code === "ArrowLeft" || e.code === "A"
  ){
    removeImageIndex();
  } else if(  e.code === "ArrowRight" || e.code === "D"){
    addImageIndex();
  }
});
lightboxNext.addEventListener("click",() =>{
  addImageIndex();
});
lightboxPrev.addEventListener("click", () =>{
  removeImageIndex();
});
function addImageIndex(){
  if(arrayIndex == photosArray.length-1){
    arrayIndex=0;}
  else{
    arrayIndex+=1;
  }
  updateDom(arrayIndex);
}
function removeImageIndex(){
  if(arrayIndex == 0){
    arrayIndex=photosArray.length-1;}
  else{
    arrayIndex-=1;
  }
  updateDom(arrayIndex);
}

cards_array.forEach((card,i) =>{
  card.addEventListener("keydown", (e) =>{
    if(e.code === "Enter" || e.code === "space"){
      e.preventDefault();
      arrayIndex = i;
      updateDom(arrayIndex);
      checkLightBox();
    }
  });
});