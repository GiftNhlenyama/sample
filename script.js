document.addEventListener('DOMContentLoaded', function() {
    // 1. Particles.js Initialization
    function initParticles() {
        try {
            const particlesContainer = document.getElementById('particles-js');
            if (!particlesContainer) throw new Error('Missing particles-js container');
            
            if (typeof particlesJS !== 'function') throw new Error('Particles.js library not loaded');
            
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: "#ffffff" },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: false },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#ffffff",
                        opacity: 0.4,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 6,
                        direction: "none",
                        random: false,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" },
                        resize: true
                    },
                    modes: {
                        repulse: { distance: 100, duration: 0.4 },
                        push: { particles_nb: 4 }
                    }
                },
                retina_detect: true
            });
        } catch (error) {
            console.error('Particles.js Error:', error);
        }
    }

    // 2. Download Handler
    function handleDownload() {
        try {
            let downloadLink = document.getElementById('downloadLink');
            if (!downloadLink) {
                downloadLink = document.createElement('a');
                downloadLink.id = 'downloadLink';
                document.body.appendChild(downloadLink);
            }
            downloadLink.click();
        } catch (error) {
            console.error('Download Error:', error);
        }
    }

    // 3. Scroll Management
    function manageScroll() {
        // Immediate reset
        window.scrollTo(0, 0);
        
        // Smooth scroll after load
        window.addEventListener('load', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    // Execution Flow
    (function main() {
        initParticles();
        manageScroll();
        
        // Delay download until after initial rendering
        setTimeout(() => {
            handleDownload();
        }, 800);
    })();
});

 function smoothScroll(target) {
  const element = document.querySelector(target);
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}


const scroller = document.getElementById("scroller");

// Efficient scroll handler using requestAnimationFrame
let isScrolling;
window.addEventListener("scroll", () => {
  window.cancelAnimationFrame(isScrolling);
  isScrolling = window.requestAnimationFrame(() => {
    const show = window.scrollY > 150;
    scroller.classList.toggle("show", show);
  });
});

// Smooth scroll on click
scroller.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Keyboard accessibility
scroller.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});





window.addEventListener('load', () => {
      const loader = document.getElementById('loader');
      const content = document.querySelector('.content');

      setTimeout(() => {
        loader.classList.add('fade-out');
        content.classList.add('visible');
      }, 2500); // Delay for a smooth feel
});






 document.addEventListener('DOMContentLoaded', () => {
            // Array of data & analytics concepts with Font Awesome icons and text labels.
            // Icons are chosen to be representative of the concept as depicted in the image.
            const concepts = [
                { name: "Data Visualization", icon: '<i class="fa-solid fa-chart-column"></i>' },
                { name: "Power BI", icon: '<i class="fa-solid fa-chart-pie"></i>' },
                { name: "Analytics", icon: '<i class="fa-solid fa-chart-line"></i>' },
                { name: "Predictive Analytics", icon: '<i class="fa-solid fa-arrow-trend-up"></i>' },
                { name: "Data Mining", icon: '<i class="fa-solid fa-cubes"></i>' },
                { name: "Natural Language", icon: '<i class="fa-solid fa-language"></i>' },

                { name: "Computer Vision", icon: '<i class="fa-solid fa-eye"></i>' },
                { name: "Data Governance", icon: '<i class="fa-solid fa-sitemap"></i>' },
                { name: "Big Data", icon: '<i class="fa-solid fa-server"></i>' },
                { name: "Data Pipelines", icon: '<i class="fa-solid fa-shuffle"></i>' },
                { name: "Data Warehouse", icon: '<i class="fa-solid fa-warehouse"></i>' },
                { name: "Database", icon: '<i class="fa-solid fa-database"></i>' },

                { name: "Feature Engineering", icon: '<i class="fa-solid fa-gears"></i>' },
                { name: "Machine Learning", icon: '<i class="fa-solid fa-robot"></i>' },
                { name: "AI Solutions", icon: '<i class="fa-solid fa-robot"></i>' }, // Same icon as ML, as in the image
                { name: "Neural Networks", icon: '<i class="fa-solid fa-network-wired"></i>' },
                { name: "Development", icon: '<i class="fa-solid fa-code"></i>' },
                { name: "Cloud Computing", icon: '<i class="fa-solid fa-cloud"></i>' },

                { name: "Mobile", icon: '<i class="fa-solid fa-mobile-screen-button"></i>' },
                { name: "Security", icon: '<i class="fa-solid fa-shield"></i>' }, // Duplicate, as in the image
                { name: "IoT", icon: '<i class="fa-solid fa-microchip"></i>' },
                { name: "Support", icon: '<i class="fa-solid fa-headset"></i>' },
                { name: "Pricing", icon: '<i class="fa-solid fa-dollar-sign"></i>' }
            ];

            const directionToggle = document.getElementById('direction-toggle');
            const toggleIcon = document.getElementById('toggle-icon'); // Get the SVG element
            const body = document.body;
            const rep2025 = document.querySelector('.rep2025');
            const marquees = document.querySelectorAll('.marquee');

            let isVerticalMode = false; // Track the current mode

            /**
             * Creates an element for a concept card including icon and name.
             * @param {object} concept - The concept object containing name and icon HTML string.
             * @returns {HTMLElement} The created div element containing the icon and label.
             */
            const createConceptCard = (concept) => {
                const div = document.createElement('div');
                div.classList.add('icon-card'); // Add a class for styling
                div.innerHTML = `
                    ${concept.icon}
                    <span class="label">${concept.name}</span>
                `;
                return div;
            };

            // Populate all marquee groups with concept cards.
            const populateMarquees = () => {
                marquees.forEach(marquee => {
                    marquee.querySelectorAll('.marquee__group').forEach(group => {
                        const fragment = document.createDocumentFragment(); // Use DocumentFragment for performance
                        concepts.forEach(concept => {
                            fragment.appendChild(createConceptCard(concept));
                        });
                        group.innerHTML = ''; // Clear existing content
                        group.appendChild(fragment); // Append once
                    });
                });
            };

            // Initial population of concepts
            populateMarquees();

            // Toggle between horizontal and vertical modes
            directionToggle.addEventListener('click', () => {
                isVerticalMode = !isVerticalMode; // Toggle the state

                body.classList.toggle('vertical-mode', isVerticalMode);
                rep2025.classList.toggle('rep2025--vertical', isVerticalMode);

                marquees.forEach(marquee => {
                    marquee.classList.toggle('marquee--vertical', isVerticalMode);
                });

                // Update aria-label for accessibility
                directionToggle.setAttribute('aria-label', isVerticalMode ? 'Switch carousel to horizontal direction' : 'Switch carousel to vertical direction');

                // Toggle icon animation
                if (isVerticalMode) {
                    toggleIcon.classList.remove('horizontal-icon');
                    toggleIcon.classList.add('vertical-icon');
                } else {
                    toggleIcon.classList.remove('vertical-icon');
                    toggleIcon.classList.add('horizontal-icon');
                }
            });
        });
