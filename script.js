window.addEventListener("keydown", function (event) {
    document.getElementById("key").textContent = event.key;
    document.getElementById("keyName").textContent =
        "Key pressed: " + event.key;
});

