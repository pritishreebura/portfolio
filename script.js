let menuBtn = document.getElementById("menuBtn");
let navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


// Close mobile menu after clicking a link

let navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


// ===============================
// PROJECT FILTER
// ===============================

let filterButtons = document.querySelectorAll(".filter-btn");
let projects = document.querySelectorAll(".project-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active from all buttons

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        // Add active to clicked button

        button.classList.add("active");


        let filter = button.getAttribute("data-filter");


        projects.forEach(function (project) {

            let category = project.getAttribute("data-category");


            if (filter === "all" || category.includes(filter)) {

                project.style.display = "block";

            } else {

                project.style.display = "none";

            }

        });

    });

});


// ===============================
// SCROLL REVEAL
// ===============================

let revealElements = document.querySelectorAll(
    ".section-heading, .project-card, .skill-category, .stat-card, .education-card, .cert-card"
);


let observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.1
    }

);


revealElements.forEach(function (element) {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition = "all 0.7s ease";

    observer.observe(element);

});