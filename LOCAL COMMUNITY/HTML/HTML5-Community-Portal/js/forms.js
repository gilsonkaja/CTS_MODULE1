// forms.js - form validation and submit logic

let isFormDirty = false;

window.onbeforeunload = (event) => {
    if (isFormDirty) {
        return "Unsaved changes will be lost.";
    }
};

function markDirty() {
    isFormDirty = true;
}

// dynamic characters counter
function countChars() {
    const msg = document.getElementById("msg");
    const count = document.getElementById("count");
    if (!msg || !count) return;
    const len = msg.value.length;
    
    if (len > 200) {
        msg.value = msg.value.substring(0, 200);
        count.textContent = "Characters: 200/200 (Max reached)";
        count.style.color = "red";
    } else {
        count.textContent = "Characters: " + len + "/200";
        count.style.color = "#555";
    }
}

// phone validator on blur
function checkPhone() {
    const phone = document.getElementById("phone");
    const pError = document.getElementById("phoneError");
    if (!phone || !pError) return true;
    
    const val = phone.value.trim();
    const pattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
    
    if (val !== "" && !pattern.test(val)) {
        pError.style.display = "inline"; // show warning span
        phone.style.borderColor = "red";
        console.log("Validation: invalid phone layout.");
        return false;
    } else {
        pError.style.display = "none";
        phone.style.borderColor = "#ccc";
        return true;
    }
}

// update registration fees dynamically
function showFee() {
    const select = document.getElementById("evtType");
    const feeText = document.getElementById("fee");
    if (!select || !feeText) return;
    
    let fee = "$0";
    if (select.value === "cleanup") fee = "Free";
    else if (select.value === "concert") fee = "$15";
    else if (select.value === "marathon") fee = "$25";
    else if (select.value === "workshop") fee = "$10";
    
    feeText.textContent = " Fee: " + fee;
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form");
    if (form) {
        form.onsubmit = function(event) {
            event.preventDefault(); // stop page reload
            
            console.log("Form submit captured. Validating...");

            const isPhoneValid = checkPhone();
            if (!isPhoneValid) {
                alert("Please correct form errors before submitting.");
                return;
            }

            // extract inputs using form.elements collection
            const elements = form.elements;
            const nameVal = elements["name"].value.trim();
            const emailVal = elements["email"].value.trim();
            const phoneVal = elements["phone"].value.trim();
            const evtVal = elements["evtType"].value;
            const msgVal = elements["msg"].value.trim();

            const output = document.querySelector("#out");
            if (output) {
                output.textContent = "Registering... please wait.";
                output.style.color = "blue";
            }

            const registrationPayload = {
                name: nameVal,
                email: emailVal,
                phone: phoneVal,
                eventType: evtVal,
                message: msgVal,
                timestamp: new Date().toISOString()
            };

            // send data via mock POST
            postRegistrationAPI(registrationPayload)
                .then(serverResult => {
                    if (output) {
                        output.textContent = "Thank you, " + nameVal + "! Registered for " + evtVal + ". ID: " + serverResult.id;
                        output.style.color = "green";
                    }
                    console.log("Registration complete.");
                    
                    isFormDirty = false;
                    form.reset();
                    
                    const feeText = document.getElementById("fee");
                    if (feeText) feeText.textContent = "";
                })
                .catch(error => {
                    if (output) {
                        output.textContent = "Error: " + error.message;
                        output.style.color = "red";
                    }
                    console.log("POST failed.");
                });
        };
    }
});
