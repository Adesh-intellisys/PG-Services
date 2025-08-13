document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    // Collect form values
    const booking = {
      fullName: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      checkin: document.getElementById("checkin").value,
      duration: document.getElementById("duration").value,
      roomType: document.getElementById("roomType").value,
      notes: document.getElementById("notes").value
    };
  
    // Get existing bookings from local storage or start with an empty array
    let bookings = JSON.parse(localStorage.getItem("pgBookings")) || [];
  
    // Add the new booking
    bookings.push(booking);
  
    // Save the updated array to local storage
    localStorage.setItem("pgBookings", JSON.stringify(bookings));
  
    // Notify user
    alert("Booking submitted successfully! Data saved in local storage.");
  
    // Clear the form
    this.reset();
  });
  