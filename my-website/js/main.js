

window.addEventListener("load", function () {
    
    const images = [
        {path: "images/shanghai-tower.jpg", description:"Shanghai Tower rising above the clouds.", info:"<h3>Welcome to the Shanghai Tower!</h3><br> At 632 meters, it's the tallest building in China.<br> It turns 120° as it rises, which helps it stand up to strong winds.<br> It's really two buildings in one, with a glass outer skin that works like a giant thermos. Near the top, a 1,000-ton pendulum keeps the tower steady during typhoons, and its elevators zip up at about 46 mph.<br><br> Enjoy the view!"},
        {path: "images/maureen.jpg", description:"Say Hello to Maureen.", info:"This eight-legged beast towers over the adventurer at its feet, and it was made with a 3D printer, built up one thin layer of plastic at a time.<br><br> Lean in close and you'll see the small hairs of her body. Its sharp, faceted low-poly design gives it a crystal-like look, and those long, spindly legs take careful printing to stand up on their own. Just don't stay too long, it looks hungry!"},
        {path: "images/peoplending.jpg", description:"Billboard with an unfortunate word choice.", info:"<h3>What are these guys actually advertising?</h3><br> This billboard was meant to say PEOPLE LENDING, cleverly sharing the LE in the middle.<br><br> But read it a little too fast, like most drivers will, and you get<br> <em>PEOPLE ENDING</em>,<br> which sounds less like a friendly community bank and more like a supervillain's mission statement. The two smiling bankers next to it don't help.<br><br> Let this be a reminder to every designer out there: before anything goes to print, read it upside down, sideways, out loud, and at 55 mph. If your clever wordplay can be misread, someone will misread it, and then probably take a picture of it."},
        {path: "images/detroit-helmet.jpg", description:"Stylized Illustration of a Detroit Lions helmet.", info:"This is a stylized digital illustration of a Detroit Lions football helmet, done in the team's signature Honolulu Blue and silver.<br><br> The artist, who goes uncredited here, imagined the helmet as if it were made of liquid chrome, with swirling metal around the leaping lion logo and icy drips running off the face mask like it just came in from a Michigan winter.<br><br> It's a real object reimagined in a way that could never exist in real life, and that's the fun of digital art.<br><br> Keep your hands to yourself, though, it looks like it might still be melting!"},
        {path: "images/underground-cage.jpg", description:"Mysterious gate hidden beneath northwoods boulders.", info:"Tucked beneath these mossy boulders, deep in the northwoods, is a gate that no ordinary hands put here.<br><br> Local legend says the fey folk built it long ago to lock away the Hollow King, a trickster who stole the autumn colors from the forest one leaf at a time.<br><br> Every fall the leaves still turn, so they say, because the old bars are holding, but on quiet evenings you might hear a faint rattle from the darkness and the soft whisper of someone asking you to just lift the latch.<br><br> Whatever you do, don't answer him.<br><br> Officially, gates like this are put up to protect hibernating bats... or at least that's what the fey would like you to believe."},
        {path: "images/karaoki.jpg", description:"Karaoke singer and DJ lost in the music.", info:"<h3>Step right up to the karaoke stage, everyone!</h3><br> Here we catch a singer mid-song, beanie on, glasses glinting under the pink and blue bar lights, giving it everything they've got.<br><br> Just behind them: the DJ has their head thrown back and eyes closed, completely lost in the moment. A little haze in the air gives the whole scene a dreamy glow, almost like an aura around the pair.<br><br> You can't plan a shot like this. You just have to be in the right place with your camera ready when the music takes over.<br><br> Nights like this are what karaoke is all about!"},
        {path: "images/man-v-ai.png", description:"Humans and AI weighing the scales of justice.", info:"<h3>Now we arrive at the big question of our time!</h3><br> This digital illustration imagines the meeting point between people and artificial intelligence.<br><br> On one side stands a robot holding a balance scale, and on the other a man with a second scale floating between them, as if the two sides are weighing what's fair.<br><br> Two giant robots watch from the edges, and above it all a human eye looks on, reminding us that people must be the ones keeping watch.<br><br> It's a fitting image for a time when we're all figuring out how humans and AI will share the road ahead.<br><br> Which way will the scales tip? Stick around and find out!"},
        {path: "images/setting-clouds.jpg", description:"A sky full of rippling clouds glowing bright orange and gold against a dark background.", info:"This sky caught fire for just a few minutes while the sun sat low on the horizon.<br><br> Here's the science behind the show:<br> when the sun is that low, its light has to travel through much more of the atmosphere to reach us.<br> Most of the blue light gets scattered away along the way,<br> and the warm oranges and reds make it through to paint the undersides of the clouds.<br><br> The clouds' rippled, feathery texture catches that light in thousands of little highlights, turning the whole sky into something that looks almost like a painting.<br><br> Moments like this don't last long, so when the sky starts glowing, grab your camera fast!"},
        {path: "images/skipper.jpg", description:"Skipper: the crowned king of the recliner.", info:"<h3>And last but certainly not least, bow your heads for the true ruler of this gallery!</h3><br> Behold His Royal Highness, Skipper, a tabby who has clearly never questioned his place at the top.<br> With his jeweled crown and gold lion pendant (compliments of AI), he's simply showing the world what he's always known about himself: he's the king of the jungle, or at least of the living room recliner.<br><br> Just look at that stare.<br> You are in his presence, and you may admire him, but only from a respectful distance.<br><br> So, thank you for visiting, and please, no flash photography, the king is not amused!"}
    ];


    const mainImg = document.getElementById("mainImg");
    const caption = document.getElementById("caption");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const aboutImg = document.getElementById("aboutImg");
    let currentImg = 0;


    function showImage(imgObj){
        mainImg.src = imgObj.path;
        mainImg.alt = imgObj.description;
        caption.innerHTML = imgObj.description;
        aboutImg.innerHTML = imgObj.info;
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
        if(currentImg < 0){
            currentImg = images.length - 1;
        }
        showImage(images[currentImg]);
    })
    
    
    const menuButton = document.getElementById("menu-button");
    const navBar = document.getElementById("main-nav");
    menuButton.addEventListener("click", function () {
        if (navBar.classList.contains("open")) {
            navBar.classList.remove("open");
        } else {
            navBar.classList.add("open");
        }
    });
});