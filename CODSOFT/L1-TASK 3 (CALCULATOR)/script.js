let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        let value = this.innerText;

        if (value === "C") {
            display.value = "0";
        }
        else if (value === "=") {
            display.value = eval(display.value);
        }
        else {
            if (display.value === "0") {
                display.value = value;
            } else {
                display.value += value;
            }
        }
    });
}
