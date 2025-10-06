const card = document.querySelector(".hidden-card");
const shareProfile = document.querySelector(".share-profile");
const cross = document.querySelector(".cross-mark");
const follow = document.querySelector(".follow-me");
shareProfile.addEventListener("click", function() {
    // toggle scale class
    card.classList.toggle("scale-0");
    card.classList.toggle("scale-100");
});

cross.addEventListener("click", function () {
    card.classList.toggle("scale-0");
    card.classList.toggle("scale-100");
});

follow.addEventListener("click", () => {
    if(follow.innerHTML == "Follow Me"){
        follow.innerHTML = "Followed";
        Toastify({
            text: "Followed Successfully",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #003bb0ff, #96c93d)",
        }).showToast();
    }
    else{
        follow.innerHTML = "Follow Me"
        Toastify({
            text: "Unfollowed",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #003bb0ff, #96c93d)",
        }).showToast();
    }
})
