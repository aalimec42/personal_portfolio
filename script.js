// ====================================================
//                 PORTFOLIO JAVASCRIPT
// ====================================================

// =========================
//         Navbar Scroll
// =========================

// const navbar = document.querySelector(".navbar");

// window.addEventListener("scroll", () => {

//     if (window.scrollY > 50) {

//         navbar.style.background = "#08101f";
//         navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";

//     } else {

//         navbar.style.background = "rgba(15,23,42,.92)";
//         navbar.style.boxShadow = "none";

//     }

// });

// =========================
//     Scroll To Top Button
// =========================

// const topBtn = document.getElementById("topBtn");

// window.addEventListener("scroll", () => {

//     if (window.pageYOffset > 300) {

//         topBtn.style.display = "block";

//     } else {

//         topBtn.style.display = "none";

//     }

// });

// topBtn.addEventListener("click", () => {

//     window.scrollTo({

//         top: 0,
//         behavior: "smooth"

//     });

// });

// =========================
//     Active Navigation Link
// =========================

// const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll(".nav-link");

// window.addEventListener("scroll", () => {

//     let current = "";

//     sections.forEach(section => {

//         const sectionTop = section.offsetTop - 120;

//         if (pageYOffset >= sectionTop) {

//             current = section.getAttribute("id");

//         }

//     });

//     navLinks.forEach(link => {

//         link.classList.remove("active");

//         if (link.getAttribute("href") === "#" + current) {

//             link.classList.add("active");

//         }

//     });

// });

// =========================
//     Fade Animation
// =========================

// const observer = new IntersectionObserver((entries)=>{

//     entries.forEach((entry)=>{

//         if(entry.isIntersecting){

//             entry.target.classList.add("show");

//         }

//     });

// },{
//     threshold:0.2
// });

// document.querySelectorAll("section").forEach((section)=>{

//     section.classList.add("hidden");

//     observer.observe(section);

// });

// =========================
//     Typing Animation
// =========================

// const roles = [
//     "Full Stack Developer",
//     "Python Developer",
//     "Frontend Developer",
//     "React Developer"
// ];

// let i = 0;
// let j = 0;
// let current = "";
// let isDeleting = false;

// function type() {

//     current = roles[i];

//     if (!isDeleting) {
//         document.getElementById("typing").innerHTML = current.substring(0, j++);
//     } else {
//         document.getElementById("typing").innerHTML = current.substring(0, j--);
//     }

//     if (j === current.length + 1) {
//         isDeleting = true;
//         setTimeout(type, 1000);
//         return;
//     }

//     if (j === 0) {
//         isDeleting = false;
//         i++;
//         if (i === roles.length) i = 0;
//     }

//     setTimeout(type, isDeleting ? 50 : 120);
// }

// type();

// =========================
//     Skill Animation
// =========================

// const progressBars = document.querySelectorAll(".progress-bar");

// const progressObserver = new IntersectionObserver((entries)=>{

//     entries.forEach((entry)=>{

//         if(entry.isIntersecting){

//             entry.target.style.width =
//             entry.target.getAttribute("style").split(":")[1];

//         }

//     });

// });

// progressBars.forEach(bar=>{

//     progressObserver.observe(bar);

// });

// =========================
//     Button Hover Effect
// =========================

// document.querySelectorAll(".btn").forEach(btn=>{

//     btn.addEventListener("mouseenter",()=>{

//         btn.style.transform="scale(1.05)";

//     });

//     btn.addEventListener("mouseleave",()=>{

//         btn.style.transform="scale(1)";

//     });

// });

// =========================
//     Console Message
// =========================

// console.log("====================================");
// console.log("Portfolio Developed by Prasanna R K");
// console.log("Full Stack Developer");
// console.log("====================================");
/*====================================================
                PORTFOLIO JAVASCRIPT
====================================================*/

/*=========================
        Navbar Scroll
=========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "#08101f";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";

    } else {

        navbar.style.background = "rgba(15,23,42,.92)";
        navbar.style.boxShadow = "none";

    }

});

/*=========================
    Scroll To Top Button
=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.pageYOffset > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/*=========================
    Active Navigation Link
=========================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================
    Auto-close mobile menu
    on link tap (phones/tablets)
=========================*/

const navbarCollapse = document.getElementById("navbarNav");

if (navbarCollapse) {

    const bsCollapse = window.bootstrap
        ? new bootstrap.Collapse(navbarCollapse, { toggle: false })
        : null;

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (navbarCollapse.classList.contains("show") && bsCollapse) {
                bsCollapse.hide();
            }

        });

    });

}

/*=========================
    Fade Animation
=========================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach((section)=>{

    section.classList.add("hidden");

    observer.observe(section);

});

/*=========================
    Typing Animation
=========================*/

const roles = [
    "Full Stack Developer",
    "Python Developer",
    "Frontend Developer",
    "React Developer"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type() {

    current = roles[i];

    if (!isDeleting) {
        document.getElementById("typing").innerHTML = current.substring(0, j++);
    } else {
        document.getElementById("typing").innerHTML = current.substring(0, j--);
    }

    if (j === current.length + 1) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (j === 0) {
        isDeleting = false;
        i++;
        if (i === roles.length) i = 0;
    }

    setTimeout(type, isDeleting ? 50 : 120);
}

type();

/*=========================
    Skill Animation
=========================*/

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.style.width =
            entry.target.getAttribute("style").split(":")[1];

        }

    });

});

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});

/*=========================
    Button Hover Effect
=========================*/

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

/*=========================
    Console Message
=========================*/

console.log("====================================");
console.log("Portfolio Developed by Prasanna R K");
console.log("Full Stack Developer");
console.log("====================================");