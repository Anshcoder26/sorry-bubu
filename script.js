function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart-burst");

    const hearts = ["💖","💕","💗","💞","❤️","💓"];

    heart.innerHTML =
        hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left =
        Math.random()*100 + "vw";

    heart.style.top =
        Math.random()*100 + "vh";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

function showLetter() {

    document
        .getElementById("letter")
        .classList
        .remove("hidden");

    document
        .getElementById("gallerySection")
        .classList
        .remove("hidden");

    document.querySelector(".panda").innerHTML =
        "🐼💖";

    document.querySelector(".mainBtn").innerHTML =
        "I Love You Bubu ❤️";

    for(let i=0;i<50;i++){

        setTimeout(()=>{
            createHeart();
        },i*80);
    }

    setTimeout(()=>{

        document
        .getElementById("gallerySection")
        .scrollIntoView({
            behavior:"smooth"
        });

    },800);
}