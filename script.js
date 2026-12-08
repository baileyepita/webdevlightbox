
filterCont = document.querySelector(".filter");
innerHTML = "";
photosArray.forEach((img) => {
  filterCont.innerHTML += `
    <div class="card" tabindex="0" aria-label="${img.title} - ${img.category}">
      <img class="post_img" src="${img.imageUrl}" alt="${img.title}" />
      <img
        class="fullscreen"
        src="./assets/eye.svg"
        alt="view fullscreen"
        role="button"
        aria-pressed="false"
      />
      <span class="title">${img.title}</span>
      <span class="categorie">${img.category}</span>
    </div>
  `;
});

/*
photosArray.forEach((img) =>{
  filterCont.innerHTML += "
  <div class="card" tabindex="0" aria-label="${img.title} - ${img.catagory}">
    <img class="post_img" src="${img.imageUrl}" alt="${image.title}" />
      <img
        class = "fullscreen"
        src="./assets/eye.svg"
        alt = "view fullscreen"
        role="button"
        aria-pressed="false"
      />
      <span class="title">${img.title}</span>
      <span class="catagorie">${img.catagory}</span>
    </div>
  ";
});
*/
