// Welcome Message
console.log("Welcome to Shaik Yasmin Portfolio");

// Button Animation
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
        button.style.transition = "0.3s";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });
});