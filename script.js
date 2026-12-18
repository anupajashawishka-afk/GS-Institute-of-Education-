function showProtectionMessage(msg) {
    const toast = document.getElementById("protection-toast");
    if (toast) {
        toast.textContent = msg;
        toast.className = "show";
        setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 2500);
    }
}

document.addEventListener("contextmenu", function(e) {
    e.preventDefault();
    showProtectionMessage("Content is protected !!");
});

document.addEventListener("keydown", function(e) {
    const tag = e.target.tagName.toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA") return true;

    if ((e.ctrlKey || e.metaKey) && ['a', 'c', 'x', 'u', 's', 'p', 'i'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        showProtectionMessage("You are not allowed to copy content or view source");
        return false;
    }
    if (e.key === "F12") {
        e.preventDefault();
        showProtectionMessage("Developer tools are disabled !!");
        return false;
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const name = document.getElementById("studentName").value;
            alert(`Thank you, ${name}! Your message has been sent.`);
            contactForm.reset();
        });
    }
});
