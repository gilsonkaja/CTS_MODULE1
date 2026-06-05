// ui.js - renders events list and binds layout filters

// render event cards dynamically into index.html
function renderEvents(eventsToRender) {
    const container = document.querySelector("#dynamic-events-container");
    if (!container) return;

    container.innerHTML = "";

    if (eventsToRender.length === 0) {
        container.innerHTML = "<p class='caption'>No matching events found.</p>";
        return;
    }

    eventsToRender.forEach(evt => {
        // filter out past or fully booked events
        const todayStr = new Date().toISOString().split("T")[0];
        const isExpired = evt.date < todayStr;
        const isSoldOut = evt.seats <= 0;

        if (isExpired || isSoldOut) {
            console.log("Skipping event: " + evt.name);
            return;
        }

        const card = document.createElement("div");
        card.className = "eventCard";
        card.setAttribute("data-event-id", evt.id);

        const { id, name, category, date, location, seats, description } = evt;

        card.innerHTML = `
            <h3>${name}</h3>
            <p><strong>Category:</strong> ${category.toUpperCase()} | <strong>Location:</strong> ${location}</p>
            <p><strong>Date:</strong> ${date} | <span class="highlight">${seats} seats left</span></p>
            <p style="margin-top: 8px; font-size: 14px; color: #555;">${description}</p>
            <div style="margin-top: 12px; display: flex; gap: 10px;">
                <button class="reg-btn" onclick="handleRegisterBtnClick(${id})">Register</button>
                <button class="cancel-btn" style="background-color: #dc3545; display: none;" onclick="handleCancelBtnClick(${id})">Cancel</button>
            </div>
        `;

        container.appendChild(card);
    });
}

// filter array by active selects and inputs
function filterAndRender() {
    const categoryFilter = document.querySelector("#categoryFilter");
    const searchBar = document.querySelector("#searchBar");

    const categoryVal = categoryFilter ? categoryFilter.value : "all";
    const searchVal = searchBar ? searchBar.value.toLowerCase().trim() : "";

    let list = [...eventList];

    if (categoryVal !== "all") {
        list = list.filter(evt => evt.category === categoryVal);
    }

    if (searchVal !== "") {
        list = list.filter(evt => evt.name.toLowerCase().includes(searchVal));
    }

    renderEvents(list);
}

// bind filters onchange and search input keydowns
function bindUIControls() {
    const categoryFilter = document.querySelector("#categoryFilter");
    const searchBar = document.querySelector("#searchBar");

    if (categoryFilter) {
        categoryFilter.onchange = function(event) {
            console.log("Filter: " + event.target.value);
            filterAndRender();
        };
    }

    if (searchBar) {
        searchBar.onkeydown = function(event) {
            console.log("Search input: " + event.key);
            setTimeout(filterAndRender, 0);
        };
    }
}

function handleRegisterBtnClick(eventId) {
    try {
        const result = registerUser(eventId);
        
        if (result.success) {
            alert(result.msg);
            
            // toggle buttons inside DOM
            const card = document.querySelector(`.eventCard[data-event-id="${eventId}"]`);
            if (card) {
                card.querySelector(".reg-btn").style.display = "none";
                card.querySelector(".cancel-btn").style.display = "inline-block";
            }
            
            filterAndRender();
        }
    } catch (error) {
        alert("Could not register: " + error.message);
    }
}

function handleCancelBtnClick(eventId) {
    try {
        const result = cancelUserRegistration(eventId);
        
        if (result.success) {
            alert("Cancelled registration for " + result.event.name);
            
            const card = document.querySelector(`.eventCard[data-event-id="${eventId}"]`);
            if (card) {
                card.querySelector(".reg-btn").style.display = "inline-block";
                card.querySelector(".cancel-btn").style.display = "none";
            }
            
            filterAndRender();
        }
    } catch (error) {
        alert("Could not cancel: " + error.message);
    }
}
