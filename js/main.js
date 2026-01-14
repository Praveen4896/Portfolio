/**
 * Main JavaScript File
 * Handles dynamic content rendering and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    setupSmoothScrolling();
});

function renderSkills() {
    // Categorized skills based on resume
    const skillsData = {
        "Backend & Frameworks": [
            "C#", ".NET Core 3.1/6/7/8", "ASP.NET MVC", "Web API",
            "Entity Framework Core", "LINQ", "RESTful Services", "Microservices"
        ],
        "Frontend": [
            "Angular 14–16", "React.js", "TypeScript", "JavaScript ES6+",
            "HTML5", "CSS3", "Bootstrap", "Angular Material"
        ],
        "Cloud & DevOps": [
            "Azure App Services", "Azure Functions", "Azure Monitor", "Azure Storage",
            "Azure SQL", "AKS", "Azure DevOps", "Docker", "Kubernetes"
        ],
        "Databases": [
            "SQL Server", "PostgreSQL", "MySQL", "Oracle", "T-SQL"
        ]
    };

    const skillsContainer = document.getElementById('skills-container');

    if (skillsContainer) {
        skillsContainer.innerHTML = ''; // Clear existing content

        for (const [category, skills] of Object.entries(skillsData)) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'skills-category';

            const categoryTitle = document.createElement('h3');
            categoryTitle.textContent = category;
            categoryDiv.appendChild(categoryTitle);

            const gridDiv = document.createElement('div');
            gridDiv.className = 'skills-grid';

            skills.forEach(skill => {
                const skillCard = document.createElement('span'); // Changed to span for pill style
                skillCard.className = 'skill-pill';           // Changed class to skill-pill
                skillCard.textContent = skill;
                gridDiv.appendChild(skillCard);
            });

            categoryDiv.appendChild(gridDiv);
            skillsContainer.appendChild(categoryDiv);
        }
    }
}

function setupSmoothScrolling() {
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}
