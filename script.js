const statusButton = document.getElementById("status-button");
const statusMessage = document.getElementById("status-message");

statusButton.addEventListener("click", function () {
    statusMessage.textContent =
        "Project status: Ready for code review after both contributions are merged into master.";
});

