/* ================= LOADER ================= */

window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 500);

});


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

  menuBtn.textContent =
    navLinks.classList.contains("active")
      ? "✕"
      : "☰";

});


/* CLOSE MENU AFTER CLICK */

document.querySelectorAll("#navLinks a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

    menuBtn.textContent = "☰";

  });

});


/* ================= SCROLL REVEAL ================= */

const revealElements =
  document.querySelectorAll(".reveal");

const observer =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12
    }

  );


revealElements.forEach(element => {

  observer.observe(element);

});


/* ================= BACK TO TOP ================= */

const topBtn =
  document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {

    topBtn.classList.add("show");

  } else {

    topBtn.classList.remove("show");

  }

});


topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* ================= YEAR ================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* ================= ACTIVE NAV ================= */

const sections =
  document.querySelectorAll("section[id]");

const navItems =
  document.querySelectorAll("#navLinks a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 160;

    if (window.scrollY >= sectionTop) {

      current =
        section.getAttribute("id");

    }

  });


  navItems.forEach(link => {

    link.classList.remove("active");

    if (
      link.getAttribute("href") ===
      "#" + current
    ) {

      link.classList.add("active");

    }

  });

});
