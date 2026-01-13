const followBtn = document.getElementById("followBtn");
const followers = document.getElementById("followers");

let isFollowed = false;

followBtn.addEventListener("click", () => {
  if (!isFollowed) {
    followBtn.textContent = "Following";
    followBtn.classList.add("followed");
    followers.textContent = parseInt(followers.textContent) + 1;
    isFollowed = true;
  } else {
    followBtn.textContent = "Follow";
    followBtn.classList.remove("followed");
    followers.textContent = parseInt(followers.textContent) - 1;
    isFollowed = false;
  }
});
