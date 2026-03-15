  const hamburger = document.querySelector(".hamburger i");
        const navLinks = document.querySelector(".nav-links");
        const authButtons = document.querySelector(".auth-buttons");

        hamburger.addEventListener("click", () => {

            navLinks.classList.toggle("active");
            authButtons.classList.toggle("active");

            if (hamburger.classList.contains("fa-bars")) {
                hamburger.classList.remove("fa-bars");
                hamburger.classList.add("fa-xmark");
            }
            else {
                hamburger.classList.remove("fa-xmark");
                hamburger.classList.add("fa-bars");
            }

        });