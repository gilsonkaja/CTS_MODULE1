// storage.js - saves dropdown preference

window.onload = () => {
    const select = document.getElementById("evtType");
    if (select) {
        const saved = localStorage.getItem("favEvent");
        if (saved) {
            select.value = saved;
            // update the fee display
            showFee();
        }
    }
};

function savePref() {
    const select = document.getElementById("evtType");
    if (select) {
        localStorage.setItem("favEvent", select.value);
        sessionStorage.setItem("editing", "true");
    }
}

function clearPrefs() {
    localStorage.removeItem("favEvent");
    sessionStorage.removeItem("editing");
    
    const select = document.getElementById("evtType");
    if (select) {
        select.value = "";
    }
    const feeText = document.getElementById("fee");
    if (feeText) {
        feeText.textContent = "";
    }
    alert("Preferences cleared!");
}
