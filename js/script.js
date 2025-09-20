//Toggle between signin and signup form

    const signinTab = document.getElementById("signin-tab");
    const signupTab = document.getElementById("signup-tab");
    const signinForm = document.getElementById("signin-form");
    const signupForm = document.getElementById("signup-form");


    signinTab.addEventListener("click", () => {    
		signinTab.classList.add("active");
		signupTab.classList.remove("active");
		signinForm.classList.add("active");
		signupForm.classList.remove("active");
    });

    signupTab.addEventListener("click", () => {      
		signupTab.classList.add("active");
		signinTab.classList.remove("active");
		signupForm.classList.add("active");
		signinForm.classList.remove("active");
    });

const mainImage = document.getElementById("main-image");
    const thumbnails = document.querySelectorAll(".thumbnails img");

    thumbnails.forEach(thumb => {
      thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;
      });
    });
 
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(button => {
      button.addEventListener("click", () => {
        
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabPanels.forEach(panel => panel.classList.remove("active"));

        
        button.classList.add("active");
        document.getElementById(button.dataset.tab).classList.add("active");
      });
    });


    