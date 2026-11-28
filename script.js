const changeBackgroundButton = document.getElementById("change-background");

changeBackgroundButton.addEventListener("click", () => {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightyellow" ? "#eaf2ff" : "lightyellow";
});
