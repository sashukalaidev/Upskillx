let courseStatus = {
    html: false,
    css: false,
    js: false
};

// Mark course as completed
function completeCourse(course, btn) {
    courseStatus[course] = true;
    btn.innerText = "Completed ✅";
    btn.disabled = true;
    btn.style.background = "#00e676";
}

// Certificate download logic
function downloadCertificate() {
    if (courseStatus.html && courseStatus.css && courseStatus.js) {
        generateCertificate();
    } else {
        alert("❌ First course ah complete pannunga\n(All courses must be completed)");
    }
}

// Dummy Certificate PDF Generator
function generateCertificate() {
    const certificateContent = `
CERTIFICATE OF COMPLETION

This is to certify that

------------------------
STUDENT NAME
------------------------

has successfully completed the
WEB DEVELOPMENT COURSE

HTML • CSS • JavaScript

Date: ${new Date().toLocaleDateString()}

Congratulations 🎉
    `;

    const blob = new Blob([certificateContent], { type: "application/pdf" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Web_Development_Certificate.pdf";
    link.click();
}
