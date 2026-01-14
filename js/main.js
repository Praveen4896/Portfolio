/**
 * Main JavaScript File
 * Handles dynamic content rendering and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    setupSmoothScrolling();
});

function renderSkills() {
    const skills = [
        ".NET Core",
        "C#",
        "Angular",
        "JavaScript (ES6+)",
        "TypeScript",
        "SQL Server",
        "HTML5 & CSS3",
        "Web API",
        "Git",
        "Azure",
        "Agile/Scrum"
    ];

    const skillsContainer = document.getElementById('skills-container');
    
    if (skillsContainer) {
        skills.forEach(skill => {
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-card';
            
            const skillName = document.createElement('span');
            skillName.className = 'skill-name';
            skillName.textContent = skill;
            
            skillCard.appendChild(skillName);
            skillsContainer.appendChild(skillCard);
        });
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
