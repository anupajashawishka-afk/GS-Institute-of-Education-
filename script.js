document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const name = document.getElementById("studentName").value;
            alert(`Thank you, ${name}! Your inquiry has been received by GS Institute of Education.`);
            contactForm.reset();
        });
    }
});
