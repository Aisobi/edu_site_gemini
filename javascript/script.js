// 10. Current Date & Time
function updateDateTime() {
    const timeDisplay = document.getElementById("current-time");
    if (timeDisplay) {
        const now = new Date();
        timeDisplay.innerText = "Current Date & Time: " + now.toLocaleString();
    }
}
setInterval(updateDateTime, 1000);
window.onload = updateDateTime;

// 6. Confirmation popup for contact form
function confirmSubmission(event) {
    event.preventDefault(); // Prevents actual page reload for the exam
    if (confirm("Are you sure you want to submit this message?")) {
        alert("Thank you! Your message has been sent.");
        document.getElementById("contactForm").reset();
    }
}

// 4. Collapsible FAQ logic
document.addEventListener("DOMContentLoaded", function() {
    const faqs = document.getElementsByClassName("faq-question");
    for (let i = 0; i < faqs.length; i++) {
        faqs[i].addEventListener("click", function() {
            this.classList.toggle("active");
            const answer = this.nextElementSibling;
            if (answer.style.display === "block") {
                answer.style.display = "none";
            } else {
                answer.style.display = "block";
            }
        });
    }
});