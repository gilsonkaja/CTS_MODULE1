// api.js - handles loading and saving event data

// fetch events using standard Promise chain
function fetchEventsWithThen() {
    console.log("Loading events...");
    return fetch('events.json')
        .then(res => {
            if (!res.ok) throw new Error("Could not fetch data");
            return res.json();
        })
        .catch(err => {
            console.log("Fetch failed, using local offline data.");
            return getLocalEventsFallback();
        });
}

// load events using async/await and show loading spinner
async function fetchEventsAsync() {
    console.log("Fetching events list...");
    const spinner = document.querySelector("#loadingSpinner");
    if (spinner) spinner.style.display = "block";

    try {
        await new Promise(r => setTimeout(r, 600)); // minor load delay
        const res = await fetch('events.json');
        if (!res.ok) throw new Error("Fetch failed");
        return await res.json();
    } catch (err) {
        console.log("Using offline data fallback");
        return getLocalEventsFallback();
    } finally {
        if (spinner) spinner.style.display = "none";
    }
}

// simulate sending form registration payload to server
function postRegistrationAPI(formData) {
    console.log("Submitting form data:", formData);
    return new Promise((resolve) => {
        setTimeout(() => {
            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(formData),
                headers: { 'Content-type': 'application/json' }
            })
            .then(res => {
                if (!res.ok) throw new Error("Server error");
                return res.json();
            })
            .then(data => {
                console.log("Submit success!");
                resolve(data);
            })
            .catch(err => {
                console.log("Offline fallback success");
                resolve({ id: 101, ...formData });
            });
        }, 1200);
    });
}

// offline mock list
function getLocalEventsFallback() {
    return [
      {
        "id": 1,
        "name": "Sunday Farmers Market",
        "category": "market",
        "date": "2026-06-01",
        "location": "Town Square",
        "seats": 100,
        "maxSeats": 100,
        "description": "Come buy fresh veggies and listen to local music."
      },
      {
        "id": 2,
        "name": "Town Park Cleanup",
        "category": "cleanup",
        "date": "2026-06-15",
        "location": "Town Park",
        "seats": 50,
        "maxSeats": 50,
        "description": "Help clean up trash in the park. Free drinks for volunteers!"
      },
      {
        "id": 3,
        "name": "Acoustic concert in Park",
        "category": "concert",
        "date": "2026-07-04",
        "location": "Central Amphitheater",
        "seats": 200,
        "maxSeats": 200,
        "description": "Relaxing music in the park. Bring a blanket!"
      },
      {
        "id": 4,
        "name": "Charity Fun Run",
        "category": "marathon",
        "date": "2026-08-20",
        "location": "Main Street",
        "seats": 0,
        "maxSeats": 150,
        "description": "5k marathon for charity. Open to all ages."
      },
      {
        "id": 5,
        "name": "Baking Workshop",
        "category": "workshop",
        "date": "2026-05-10",
        "location": "Community Center",
        "seats": 15,
        "maxSeats": 15,
        "description": "Learn to bake cookies and cupcakes."
      }
    ];
}
