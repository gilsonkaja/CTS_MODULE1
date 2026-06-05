// geolocation.js - find coordinates

function findLoc() {
    const result = document.getElementById("result");
    
    if (!navigator.geolocation) {
        result.textContent = "Geolocation is not supported by your browser.";
        result.style.color = "red";
        return;
    }

    result.textContent = "Locating...";
    result.style.color = "blue";

    const options = {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
        function(pos) {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            const acc = pos.coords.accuracy;

            result.innerHTML = "<strong>Your Location:</strong><br>" + 
                               "Latitude: " + lat.toFixed(4) + "<br>" + 
                               "Longitude: " + lon.toFixed(4) + "<br>" + 
                               "Accuracy: " + Math.round(acc) + " meters.";
            result.style.color = "green";
            console.log("Success: " + lat + ", " + lon);
        }, 
        function(err) {
            let msg = "Unable to retrieve your location.";
            
            if (err.code === err.PERMISSION_DENIED) {
                msg = "User denied Geolocation request.";
            } else if (err.code === err.POSITION_UNAVAILABLE) {
                msg = "Location information is unavailable.";
            } else if (err.code === err.TIMEOUT) {
                msg = "Request timed out.";
            }
            
            result.textContent = msg;
            result.style.color = "red";
            console.warn("Geo error code: " + err.code);
        }, 
        options
    );
}
