// events.js - handles event objects, seat count registers, and filters

let eventList = [];

// Event constructor
function CommunityEvent(id, name, category, date, location, seats, maxSeats, description) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.date = date;
    this.location = location;
    this.seats = seats; 
    this.maxSeats = maxSeats; 
    this.description = description;
}

// prototype check seats availability
CommunityEvent.prototype.checkAvailability = function() {
    return this.seats > 0;
};

// Object.entries logging
function displayObjectDetails(eventObj) {
    console.log("Event Entries:");
    const entries = Object.entries(eventObj);
    entries.forEach(([key, value]) => {
        console.log("  " + key + ": " + value);
    });
}

// closure to track category count
function makeCategoryTracker() {
    const registrations = {};
    return function(category) {
        if (!registrations[category]) {
            registrations[category] = 0;
        }
        registrations[category]++;
        console.log("Category count: " + category + " = " + registrations[category]);
        return registrations[category];
    };
}
const trackCategoryReg = makeCategoryTracker();

// create and add event to global list
function addEvent(id, name, category, date, location, seats = 20, maxSeats = 20, description = "") {
    const newEvent = new CommunityEvent(id, name, category, date, location, seats, maxSeats, description);
    eventList.push(newEvent);
    console.log("Created:", newEvent.name);
    displayObjectDetails(newEvent);
}

// filter list using callback
function filterEventsCustom(callbackFunc) {
    const clonedList = [...eventList]; 
    return clonedList.filter(callbackFunc); 
}

function filterEventsByCategory(category) {
    return filterEventsCustom(evt => evt.category.toLowerCase() === category.toLowerCase());
}

function getMusicEventsOnly() {
    return eventList.filter(evt => evt.category === "concert");
}

function formatEventDisplayCards() {
    return eventList.map(evt => {
        const { name, category, seats } = evt;
        return "Event: " + name + " [" + category.toUpperCase() + "] - Seats: " + seats;
    });
}

// reserve a seat for an event
function registerUser(eventId) {
    try {
        console.log("Registering event ID:", eventId);
        const event = eventList.find(evt => evt.id === parseInt(eventId));
        
        if (!event) {
            throw new Error("Event not found");
        }
        
        if (!event.checkAvailability()) {
            throw new Error("Event sold out");
        }

        event.seats--; // decrease seat count
        
        const message = `Registered for ${event.name} on ${event.date}!`;
        console.log(message + " Seats left: " + event.seats);
        
        trackCategoryReg(event.category); // update category count
        
        return { success: true, msg: message, event };
    } catch (err) {
        console.log("Registration failed: " + err.message);
        throw err; 
    }
}

// cancel seat reservation
function cancelUserRegistration(eventId) {
    try {
        console.log("Cancelling event ID:", eventId);
        const event = eventList.find(evt => evt.id === parseInt(eventId));
        
        if (!event) {
            throw new Error("Event not found");
        }
        
        if (event.seats >= event.maxSeats) {
            throw new Error("Already at maximum seats limit");
        }

        event.seats++; // increase seat count
        console.log("Restored seat. Seats: " + event.seats);
        
        return { success: true, event };
    } catch (err) {
        console.log("Cancellation failed: " + err.message);
        throw err;
    }
}
