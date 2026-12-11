
function openGift() {

    const cover = document.getElementById("cover");
    const gift = document.getElementById("gift");

    cover.style.transition = "opacity 0.8s ease";
    cover.style.opacity = "0";

    setTimeout(() => {

        cover.style.display = "none";
        gift.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);
}
