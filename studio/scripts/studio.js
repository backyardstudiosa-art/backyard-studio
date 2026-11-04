
document.addEventListener("DOMContentLoaded", function () {
  /* ---------------------------------
     Mobile navigation menu
  --------------------------------- */

  const menuToggle = document.querySelector(".studio-menu-toggle");
  const navigation = document.querySelector(".studio-navigation");

  if (menuToggle && navigation) {
    function closeMenu() {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu when the Escape key is pressed
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close the menu when returning to desktop screen width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }


  /* ---------------------------------
     Contact form response messages
  --------------------------------- */

  const formStatus = document.querySelector("#form-status");
  const successMessage = document.querySelector("#form-success");
  const errorMessage = document.querySelector("#form-error");

  const urlParams = new URLSearchParams(window.location.search);

  const formSent = urlParams.get("sent");
  const formError = urlParams.get("error");

  function showFormMessage(message) {
    if (!message) return;

    message.hidden = false;

    if (formStatus) {
      formStatus.hidden = false;
      formStatus.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    } else {
      message.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }

  if (formSent === "1") {
    if (errorMessage) {
      errorMessage.hidden = true;
    }

    showFormMessage(successMessage);
  }

  if (formError === "1") {
    if (successMessage) {
      successMessage.hidden = true;
    }

    showFormMessage(errorMessage);
  }
});
