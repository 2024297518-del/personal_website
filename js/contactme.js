// Function to send a message
function sendMessage(event) {

    // Prevent the form from refreshing the page
    event.preventDefault();

    // Display a thank you message
    alert("Thank you for your message!");

    // Clear all form fields after submission
    document.getElementById("contactForm").reset();
}