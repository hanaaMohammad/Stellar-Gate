 var model = document.getElementById("Model");
                var btnLogIn = document.getElementById("LogInBtn");
                var btnSignUp = document.getElementById("SignUpBtn");
                var span = document.getElementById("closeModel");
                var FormLogIn = document.getElementById("LogIn");
                var FormSignUp = document.getElementById("signUp");
                var accountInfo = document.getElementById("AccountInfo");

                btnLogIn.onclick = function () {

                    model.style.display = "block";
                    accountInfo.style.display = "none";
                    FormLogIn.style.display = "block";
                    FormSignUp.style.display = "none";


                }
                btnSignUp.onclick = function () {
                    model.style.display = "block";
                    accountInfo.style.display = "none";
                    FormLogIn.style.display = "none";
                    FormSignUp.style.display = "block";


                }
                span.onclick = function () {
                    model.style.display = "none";
                    FormSignUp.style.display = "none";
                    FormLogIn.style.display = "none";
                }
                ///// Validation 
                FormSignUp.onsubmit = function () {

                    var password = document.getElementById("PasswordSignUp").value;

                    var confirm = document.getElementById("PasswordConform").value;

                    if (password != confirm) {
                        alert("Passwords do not match");
                        return false;
                    }

                    return true;
                }


agsync function isLoggedIn() {
    try {
        var response = await fetch("../../backend/CheackSession.php", {
            cache: "no-store"});
        return response.ok && (await response.text()).trim() == "yes";
    } catch (error) {
        return false;
    }
}

async function updateNavigation() {
    var loggedIn = await isLoggedIn();
    btnLogIn.hidden = loggedIn;
    btnSignUp.hidden = loggedIn;
    document.getElementById("AccountBtn").hidden = !loggedIn;
    document.getElementById("LogOutBtn").hidden = !loggedIn;
    if (!loggedIn) {
        document.getElementById("Planets").style.display = "none";
        document.getElementById("Welcome").style.display = "";
        accountInfo.style.display = "none";
    }
}

document.getElementById("AccountBtn").onclick = async function () {
    try {
        var response = await fetch("../../backend/Home.php", {cache: "no-store"});
        if (response.status == 401) {
            await updateNavigation();
            btnLogIn.click();
            return;
        }
        if (!response.ok) throw Error("Account unavailable");
        var account = await response.json();
        document.getElementById("AccountName").textContent = account.username;
        document.getElementById("AccountEmail").textContent = account.email;
        FormLogIn.style.display = "none";
        FormSignUp.style.display = "none";
        accountInfo.style.display = "block";
        model.style.display = "block";
    } catch (error) {
        alert("Could not load account. Please try again.");
    }
};

updateNavigation();
window.addEventListener("pageshow", updateNavigation);
