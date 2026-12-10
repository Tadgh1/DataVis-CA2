fetch("projects.json")
    .then(response => response.json())
    .then(projects => {
    const list = document.getElementById("projectList");

    projects.forEach(project => {
        list.innerHTML += `
    <div class="col-md-4">
        <div class="card h-100">
            <div class="card-body">
            <p class="text-muted">${project.year}</p>
                <h5 class="card-title">${project.title}</h5>
                <p><strong>Technologies:</strong> ${project.technologies}</p>
                <p>${project.description}</p>
            </div>
        </div>
    </div>
`;
    });
});
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formFeedback").textContent =
        "Form validated successfully. No email has been sent.";
});
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
    if (document.documentElement.getAttribute("data-bs-theme") === "dark") {
        document.documentElement.setAttribute("data-bs-theme", "light");
        themeButton.textContent = "Dark Mode";
    } else {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        themeButton.textContent = "Light Mode";
    }
});
document.getElementById("contactModal").addEventListener("hide.bs.modal", function() {
    document.activeElement.blur();
});