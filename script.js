// Password
const correctPassword = "lavender";

let pageFlip;

window.onload = function () {
  const inputField = document.getElementById("passwordInput");

  inputField.focus();

  // Enter key unlock
  inputField.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      checkPassword();
    }
  });

  // Navigation (LEFT = back, RIGHT = forward)
  document.getElementById("navRight").addEventListener("click", () => {
    if (pageFlip) {
      pageFlip.flipNext("top");   // smooth forward flip
    }
  });

  document.getElementById("navLeft").addEventListener("click", () => {
    if (pageFlip) {
      pageFlip.flipPrev("top");   // smooth backward flip
    }
  });
};

// Check password
function checkPassword() {
  const input = document.getElementById("passwordInput").value;

  if (input === correctPassword) {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("bookContainer").style.display = "block";

    loadFlipbook();
  } else {
    document.getElementById("errorMsg").innerText = "...it's not right... try again...";
  }
}

// Load flipbook
function loadFlipbook() {
  pageFlip = new St.PageFlip(
    document.getElementById("book"),
    {
      width: window.innerWidth,
      height: window.innerHeight,
      size: "fixed",
      showCover: true,
      useMouseEvents: true,
      mobileScrollSupport: true,
      swipeDistance: 30
    }
  );

  pageFlip.loadFromHTML(document.querySelectorAll(".page"));
}