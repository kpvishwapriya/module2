const form = document.querySelector("#signup");
      const fname = document.querySelector("#fname");
      const email = document.querySelector("#loginEmail");
      const password = document.querySelector("#loginPassword");
      const rpassword = document.querySelector("#rpassword");
      let Signup = document.getElementById("signup");
      let Signin = document.getElementById("signin");

      function p1() {
        // Signin.style.display="none";
        // Signup.style.display="block";

        Signin.style.visibility = "hidden";
        Signup.style.visibility = "visible";
      }

      function p2() {
        // Signin.style.display="block";
        // Signup.style.display="none";

        Signin.style.visibility = "visible";
        Signup.style.visibility = "hidden";
      }

      form.addEventListener("submit", (e) => {
        if (!validateInputs()) {
          e.preventDefault();
        }
      });

      function validateInputs() {
        const usernameVal = fname.value.trim();
        const emailVal = email.value.trim();
        const passwordVal = password.value.trim();
        const cpasswordVal = rpassword.value.trim();
        let success = true;
        if (usernameVal === "") {
          success = false;
          setError(name, "Username is required");
        } else {
          setSuccess(username);
        }

        if (emailVal === "") {
          success = false;
          setError(email, "Email is required");
        } else if (!validateEmail(emailVal)) {
          success = false;
          setError(email, "Please enter a valid email");
        } else {
          setSuccess(email);
        }

        if (passwordVal === "") {
          success = false;
          setError(password, "Password is required");
        } else if (passwordVal.length < 8) {
          success = false;
          setError(password, "Password must be atleast 8 characters long");
        } else {
          setSuccess(password);
        }

        if (cpasswordVal === "") {
          success = false;
          setError(rpassword, "Confirm password is required");
        } else if (cpasswordVal !== passwordVal) {
          success = false;
          setError(rpassword, "Password does not match");
        } else {
          setSuccess(rpassword);
        }

        if (success) {
          alert("Saved successfully");
        }
        return success;
        alert("saved successfully");
      }
      //element - password, msg- pwd is reqd
      function setError(element, message) {
        const inputGroup = element.parentElement;
        const errorElement = inputGroup.querySelector(".error");

        errorElement.innerText = message;
        inputGroup.classList.add("error");
        inputGroup.classList.remove("success");
      }

      function setSuccess(element) {
        const inputGroup = element.parentElement;
        const errorElement = inputGroup.querySelector(".error");

        errorElement.innerText = "";
        inputGroup.classList.add("success");
        inputGroup.classList.remove("error");
      }

      const validateEmail = (email) => {
        return String(email)
          .toLowerCase()
          .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
          );
      };

      if (document.getElementById("signin")) {
        document.getElementById("signin").addEventListener("submit", function (e) {
          e.preventDefault();

          let email = document.getElementById("loginEmail").value;
          let password = document.getElementById("loginPassword").value;

          let user = JSON.parse(localStorage.getItem("user"));

          if (user && user.email === email && user.password === password) {
            window.location.href = "landing.html";
          } else {
            alert("Invalid Login");
          }
        });
      }

      function logout() {
        window.location.href = "index.html";
      }
