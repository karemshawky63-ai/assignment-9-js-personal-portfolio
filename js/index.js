// First and sixth Requirment Done
let links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let verticalPosition = window.scrollY;
    let scrollToUpBtn = document.getElementById("scroll-to-top");
    if (verticalPosition >= 0 && verticalPosition < 699) {
        links[0].classList.add("active");
        links[1].classList.remove("active");
        scrollToUpBtn.classList.add("opacity-0", "invisible")
    } else if (verticalPosition >= 699 && verticalPosition < 2774) {
        links[0].classList.remove("active");
        links[1].classList.add("active");
        links[2].classList.remove("active");
        scrollToUpBtn.classList.remove("opacity-0", "invisible");
    } else if (verticalPosition >= 2774 && verticalPosition < 4989) {
        links[1].classList.remove("active");
        links[2].classList.add("active");
        links[3].classList.remove("active");
    } else if (verticalPosition >= 4989 && verticalPosition < 7079) {
        links[2].classList.remove("active");
        links[3].classList.add("active");
        links[4].classList.remove("active");
    } else if (verticalPosition >= 7079 && verticalPosition < 8564) {
        links[3].classList.remove("active");
        links[4].classList.add("active");
        links[5].classList.remove("active");
    } else {
        links[4].classList.remove("active");
        links[5].classList.add("active");
    }

    scrollToUpBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    })
});

// Second Requirment Done
let html = document.querySelector("html");
let themeButton = document.getElementById("theme-toggle-button");
themeButton.addEventListener("click", function () {
    html.classList.toggle("dark");
});

// Third Requirment Done
let navTabsButtons = document.querySelectorAll("#portfolio-filters button");
let navTabsDivs = document.querySelectorAll("#portfolio-grid .portfolio-item");

for (let i = 0; i < navTabsButtons.length; i++) {
    navTabsButtons[i].addEventListener("click", function (e) {
        for (let i = 0; i < navTabsButtons.length; i++) {
            navTabsButtons[i].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "font-bold", "transition-all", "duration-300", "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700")
            navTabsButtons[i].classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white", "font-bold", "transition-all", "duration-300", "hover:shadow-lg", "hover:shadow-primary/50")
        }
        e.target.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white", "font-bold", "transition-all", "duration-300", "hover:shadow-lg", "hover:shadow-primary/50");

        console.log(e.target.getAttribute("data-filter"))
        for (let i = 0; i < navTabsDivs.length; i++) {
            if (navTabsDivs[i].getAttribute("data-category") == e.target.getAttribute("data-filter") || e.target.getAttribute("data-filter") == "all") {
                navTabsDivs[i].classList.remove("hidden");
                setTimeout(function () {
                    navTabsDivs[i].classList.remove("opacity-0", "scale-95");
                    navTabsDivs[i].classList.add("opacity-100", "scale-100");
                }, 10);
            } else {
                navTabsDivs[i].classList.remove("opacity-100", "scale-100");
                navTabsDivs[i].classList.add("opacity-0", "scale-95");

                setTimeout(function () {
                    navTabsDivs[i].classList.add("hidden");
                }, 300);
            }
        }
    });
}

// Fourth Requirment Done
let prevBtn = document.getElementById("prev-testimonial");
let nextBtn = document.getElementById("next-testimonial");
let testimonialCarousel = document.getElementById("testimonials-carousel");
let dotBtns = document.querySelectorAll(".carousel-indicator");
let currentIndex = 0;

function updateCarousel() {
    testimonialCarousel.style.transform = `translateX(${currentIndex * 33.333333}%)`;

    for (let i = 0; i < dotBtns.length; i++) {
        dotBtns[i].classList.add("bg-slate-400", "dark:bg-slate-600")
        dotBtns[i].classList.remove("bg-accent", "scale-125")
    }

    dotBtns[currentIndex].classList.add("bg-accent", "scale-125")
    dotBtns[currentIndex].classList.remove("bg-slate-400", "dark:bg-slate-600")
}

nextBtn.addEventListener("click", function () {
    currentIndex += 1;
    if (currentIndex == 4) {
        currentIndex = 0;
    }
    updateCarousel();
});


prevBtn.addEventListener("click", function () {
    currentIndex -= 1;
    if (currentIndex == -1) {
        currentIndex = 3;
    }
    updateCarousel();
});

for (let i = 0; i < dotBtns.length; i++) {

    dotBtns[i].addEventListener("click", function (e) {
        currentIndex = e.target.getAttribute("data-index");
        updateCarousel();

        for (let i = 0; i < dotBtns.length; i++) {
            dotBtns[i].classList.add("bg-slate-400", "dark:bg-slate-600")
            dotBtns[i].classList.remove("bg-accent", "scale-125")
        }

        e.target.classList.add("bg-accent", "scale-125")
        e.target.classList.remove("bg-slate-400", "dark:bg-slate-600")
    });
}

//Fifth Requirment Done

let settBtn = document.getElementById("settings-toggle");
let sideBar = document.getElementById("settings-sidebar");
let closeSideBarBtn = document.getElementById("close-settings");

settBtn.addEventListener("click", function () {
    settBtn.style.right = "20rem";
    sideBar.classList.remove("translate-x-full");
    sideBar.classList.add("translate-x-0");

    settBtn.setAttribute("aria-expanded", "true");
    sideBar.setAttribute("aria-hidden", "false");
});

closeSideBarBtn.addEventListener("click", function () {
    settBtn.style.right = "0";
    sideBar.classList.add("translate-x-full");
    sideBar.classList.remove("translate-x-0");

    settBtn.setAttribute("aria-expanded", "false");
    sideBar.setAttribute("aria-hidden", "true");
});

let body = document.querySelector("body");
let fontBtns = document.querySelectorAll(".font-option");
fontBtns[1].classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800")
fontBtns[1].classList.remove("border-slate-200", "dark:border-slate-700")

for (let i = 0; i < fontBtns.length; i++) {
    fontBtns[i].addEventListener("click", function (e) {


        for (let i = 0; i < fontBtns.length; i++) {

            fontBtns[i].classList.add("border-slate-200", "dark:border-slate-700")
            fontBtns[i].classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800")
        }

        this.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800")
        body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
        body.classList.add(`font-${this.getAttribute("data-font")}`)

    });
}


let themeBtns = document.querySelectorAll("#theme-colors-grid button");
for (let i = 0; i < themeBtns.length; i++) {
    themeBtns[i].addEventListener("click", function (e) {

        for (let i = 0; i < themeBtns.length; i++) {
            themeBtns[i].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
        }

        e.target.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")


        html.style.setProperty("--color-primary", e.target.getAttribute("data-primary"))
        html.style.setProperty("--color-primary", e.target.getAttribute("data-secondary"))
        html.style.setProperty("--color-accent", e.target.getAttribute("data-accent"))
    });
}

let resetTheme = document.getElementById("reset-settings");
resetTheme.addEventListener("click", function () {
    for (let i = 0; i < fontBtns.length; i++) {

        fontBtns[i].classList.add("border-slate-200", "dark:border-slate-700")
        fontBtns[i].classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800")
    }
    fontBtns[1].classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800")
    fontBtns[1].classList.remove("border-slate-200", "dark:border-slate-700")
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    body.classList.add("font-tajawal")

    for (let i = 0; i < themeBtns.length; i++) {
        themeBtns[i].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
    }

    themeBtns[0].classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")
    html.style.setProperty("--color-primary", themeBtns[0].getAttribute("data-primary"))
    html.style.setProperty("--color-primary", themeBtns[0].getAttribute("data-secondary"))
    html.style.setProperty("--color-accent", themeBtns[0].getAttribute("data-accent"))


    settBtn.style.right = "0";
    sideBar.classList.add("translate-x-full");
    sideBar.classList.remove("translate-x-0");

    settBtn.setAttribute("aria-expanded", "false");
    sideBar.setAttribute("aria-hidden", "true");
});

