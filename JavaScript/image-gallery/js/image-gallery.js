window.addEventListener('load', function(){

  const images = [
    {path: "images/shanghai-tower.jpg", description:"Shanghai Tower in the clouds.", info:"Welcome to the Shanghai Tower! At 632 meters, it's the tallest building in China. Notice the twist? It turns about 120° as it rises, which helps it stand up to strong winds. It's really two buildings in one, with a glass outer skin that works like a giant thermos. Near the top, a 1,000-ton pendulum keeps the tower steady during typhoons, and its elevators zip up at about 46 mph. Enjoy the view!"},
    {path: "images/maureen.jpg", description:"3D Printed black spider named Maureen.", info:"Step carefully, traveler, you've wandered into the spider's lair! This eight-legged beast towers over the adventurer at its feet, and it was made with a 3D printer, built up one thin layer of plastic at a time. Lean in close and you'll see the sparkle: it was printed in a glittery black filament that shimmers like a night sky. Its sharp, faceted low-poly design gives it a crystal-like look, and those long, spindly legs take careful printing to stand up on their own. Just don't stay too long, it looks hungry!"},
    {path: "", description:"", info:""},
    {path: "", description:"", info:""},
    {path: "", description:"", info:""},
    {path: "", description:"", info:""}
  ];


  const mainImg = document.getElementById("mainImg");
  const h3 = document.getElementById("caption");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  let currentImg = 0;


  function showImage(imgObj){
    mainImg.src = imgObj.path;
    mainImg.alt = imgObj.description;
    h3.innerHTML = imgObj.description;
  }

  showImage(images[currentImg]);

  
  btnNext.addEventListener("click", ()=>{
    currentImg ++;
    if(currentImg == images.length){
        currentImg = 0;
    }
    showImage(images[currentImg]);
  });



  btnPrev.addEventListener("click", ()=>{
    currentImg--;
    if(currentImg < images.length - 1){
        currentImg = images.length - 1;
    }
    showImage(images[currentImg]);
  })


});
