// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.textContent = "✖";
    } else {
        menuBtn.textContent = "☰";
    }
});

// CLOSE MENU AFTER CLICKING A LINK
const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// CURRENT YEAR
document.getElementById("currentYear").textContent =
    new Date().getFullYear();

// JOINING FORM
const joiningForm = document.getElementById("joiningForm");
const formMessage = document.getElementById("formMessage");

joiningForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!joiningForm.checkValidity()) {
        joiningForm.reportValidity();
        return;
    }

    const studentName =
        joiningForm.elements["studentName"].value;

    const guardian =
        joiningForm.elements["guardian"].value;

    formMessage.textContent =
        "Thank you " + studentName +
        "! Your demonstration enquiry has been completed successfully.";

    alert(
        "JOINING ENQUIRY\n\n" +
        "Student: " + studentName +
        "\nParent/Guardian: " + guardian +
        "\n\nThis is a demonstration only. No information has been sent or saved."
    );

    joiningForm.reset();
});