// main.js - starts up loading routines and logs

document.addEventListener("DOMContentLoaded", () => {
    console.log("Portal loaded");

    // page loaded alert - only on home page once per session
    if (document.querySelector("#dynamic-events-container") && !sessionStorage.getItem("welcomed")) {
        alert("Welcome to the Local Community Event Portal! The page has fully loaded.");
        sessionStorage.setItem("welcomed", "true");
    }

    const isDebugActive = true;
    console.log("Debug mode: " + isDebugActive);

    const dynamicContainer = document.querySelector("#dynamic-events-container");
    if (dynamicContainer) {
        bindUIControls(); // bind search and category filters

        // fetch mock events database
        fetchEventsAsync()
            .then(parsedEvents => {
                parsedEvents.forEach(evt => {
                    addEvent(
                        evt.id,
                        evt.name,
                        evt.category,
                        evt.date,
                        evt.location,
                        evt.seats,
                        evt.maxSeats,
                        evt.description
                    );
                });

                filterAndRender(); // display cards list
                console.log("Dashboard rendering complete");
            })
            .catch(error => {
                console.log("Error loading events: " + error);
                dynamicContainer.innerHTML = "<p class='caption' style='color: red;'>Failed to load events database.</p>";
            });
    }
});
