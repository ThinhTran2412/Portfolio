// --- Initialize Custom Cursor ---
function initCustomCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    
    if (!dot || !outline) return;

    let cursorX = 0;
    let cursorY = 0;
    let outlineX = 0;
    let outlineY = 0;
    
    let isHidden = true;

    window.addEventListener('mousemove', (e) => {
        if (isHidden) {
            dot.style.opacity = 1;
            outline.style.opacity = 1;
            isHidden = false;
        }
        
        cursorX = e.clientX;
        cursorY = e.clientY;
        
        dot.style.left = cursorX + 'px';
        dot.style.top = cursorY + 'px';
    });

    function animateOutline() {
        const ease = 0.15;
        outlineX += (cursorX - outlineX) * ease;
        outlineY += (cursorY - outlineY) * ease;
        
        outline.style.left = outlineX + 'px';
        outline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover transformations on clickable items
    const hoverables = document.querySelectorAll('a, button, .nav-item, .pastel-skill-item, .project-mini-row, .mini-link-btn, .submit-api-btn-pastel, .skill-badge, .accordion-header, .filter-btn');
    
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1.6)';
            dot.style.backgroundColor = 'var(--color-accent)';
            outline.style.transform = 'translate(-50%, -50%) scale(1.4)';
            outline.style.borderColor = 'var(--color-primary)';
            outline.style.width = '44px';
            outline.style.height = '44px';
        });
        
        item.addEventListener('mouseleave', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1)';
            dot.style.backgroundColor = 'var(--color-primary)';
            outline.style.transform = 'translate(-50%, -50%) scale(1)';
            outline.style.borderColor = 'var(--color-accent)';
            outline.style.width = '36px';
            outline.style.height = '36px';
        });
    });

    document.addEventListener('mouseleave', () => {
        dot.style.opacity = 0;
        outline.style.opacity = 0;
        isHidden = true;
    });
}

// --- Paper Airplane SVG Flight Road (Left Sidebar, Starts at Journey Section) ---
function initFlightJourney() {
    const wrapper = document.querySelector('.components-wrapper');
    const svg = document.getElementById('flight-svg');
    const pathBg = document.getElementById('flight-path-bg');
    const pathFg = document.getElementById('flight-path-fg');
    const paperPlane = document.getElementById('paper-plane');
    const journeySection = document.querySelector('.journey-section');
    
    if (!wrapper || !svg || !pathBg || !pathFg || !paperPlane || !journeySection) return;

    const canvasPadding = 30; // internal safety padding to prevent airplane clipping at edges

    // Dynamically draw left-aligned path with straight runs inside cards and loops in gaps
    function layoutRoad() {
        const h = wrapper.offsetHeight + (canvasPadding * 2);
        const w = 100; // coordinate space width

        // Explicit viewBox setup
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', `${w}`);
        svg.setAttribute('height', `${h}`);
        
        const cards = [
            document.getElementById('comp-skills'),
            document.getElementById('comp-deploy'),
            document.getElementById('comp-career'),
            document.getElementById('comp-contact')
        ];
        
        // Calculate start and end Y coordinates of the 4 cards relative to wrapper top
        const y1_start = cards[0] ? cards[0].offsetTop + canvasPadding : 200 + canvasPadding;
        const y1_end = cards[0] ? y1_start + cards[0].offsetHeight : 450 + canvasPadding;

        const y2_start = cards[1] ? cards[1].offsetTop + canvasPadding : 550 + canvasPadding;
        const y2_end = cards[1] ? y2_start + cards[1].offsetHeight : 900 + canvasPadding;

        const y3_start = cards[2] ? cards[2].offsetTop + canvasPadding : 1000 + canvasPadding;
        const y3_end = cards[2] ? y3_start + cards[2].offsetHeight : 1400 + canvasPadding;

        const y4_start = cards[3] ? cards[3].offsetTop + canvasPadding : 1500 + canvasPadding;
        const y4_end = cards[3] ? y4_start + cards[3].offsetHeight : 1800 + canvasPadding;
        
        // Shift checkpoints Y down by 40px to align with title text below top border-radius/padding
        const y1_checkpoint = y1_start + 40;
        const y2_checkpoint = y2_start + 40;
        const y3_checkpoint = y3_start + 40;
        const y4_checkpoint = y4_start + 40;

        // Gaps height relative to the shifted checkpoints
        const gap1 = y2_checkpoint - y1_end;
        const gap2 = y3_checkpoint - y2_end;
        const gap3 = y4_checkpoint - y3_end;

        // Path Design across 4 components
        const pathData = `
            M 70 ${canvasPadding}
            L 70 ${y1_checkpoint}
            L 70 ${y1_end}
            C 5 ${y1_end + gap1 * 0.2}, 5 ${y1_end + gap1 * 0.8}, 70 ${y2_checkpoint}
            L 70 ${y2_end}
            C 5 ${y2_end + gap2 * 0.2}, 5 ${y2_end + gap2 * 0.8}, 70 ${y3_checkpoint}
            L 70 ${y3_end}
            C 5 ${y3_end + gap3 * 0.2}, 5 ${y3_end + gap3 * 0.8}, 70 ${y4_checkpoint}
            L 70 ${y4_end}
            L 70 ${h - canvasPadding}
        `.replace(/\s+/g, ' ').trim();
        
        pathBg.setAttribute('d', pathData);
        pathFg.setAttribute('d', pathData);
        
        // Place checkpoints exactly at the shifted Y coords (X=70)
        if (document.getElementById('dot-skills')) {
            document.getElementById('dot-skills').setAttribute('cx', 70);
            document.getElementById('dot-skills').setAttribute('cy', y1_checkpoint);
        }
        
        if (document.getElementById('dot-deploy')) {
            document.getElementById('dot-deploy').setAttribute('cx', 70);
            document.getElementById('dot-deploy').setAttribute('cy', y2_checkpoint);
        }

        if (document.getElementById('dot-career')) {
            document.getElementById('dot-career').setAttribute('cx', 70);
            document.getElementById('dot-career').setAttribute('cy', y3_checkpoint);
        }
        
        if (document.getElementById('dot-contact')) {
            document.getElementById('dot-contact').setAttribute('cx', 70);
            document.getElementById('dot-contact').setAttribute('cy', y4_checkpoint);
        }
        
        // Save trigger positions
        window.journeyCheckpoints = [
            { id: 'dot-skills', compId: 'comp-skills', y: y1_checkpoint, activeColor: '#0ea5e9' },
            { id: 'dot-deploy', compId: 'comp-deploy', y: y2_checkpoint, activeColor: '#22c55e' },
            { id: 'dot-career', compId: 'comp-career', y: y3_checkpoint, activeColor: '#8b5cf6' },
            { id: 'dot-contact', compId: 'comp-contact', y: y4_checkpoint, activeColor: '#db2777' }
        ];

        // Export these values for color triggers in updateFlight
        window.yCoords = { y1_checkpoint, y1_end, y2_checkpoint, y2_end, y3_checkpoint, y3_end, y4_checkpoint, y4_end };

        // Render dynamic landscape images along the flight track gaps and margins
        const landscapeGroup = document.getElementById('landscape-group');
        if (landscapeGroup) {
            landscapeGroup.innerHTML = '';
            
            const elements = [];
            
            // Helper to generate staggered icons along straight vertical paths
            const addStraightScenery = (startY, endY, iconList) => {
                const spacing = 180; // pixels between icons
                let currentY = startY + 80;
                let isLeft = true; // Toggle left/right
                let iconIndex = 0;
                
                while (currentY < endY - 60) {
                    elements.push({
                        href: 'img/canh quan/' + iconList[iconIndex % iconList.length],
                        x: isLeft ? 15 : 75,
                        y: currentY,
                        w: 36, h: 36
                    });
                    isLeft = !isLeft;
                    currentY += spacing;
                    iconIndex++;
                }
            };
            
            // Add staggered icons along straight path 1 (Skills)
            addStraightScenery(y1_checkpoint, y1_end, ['icons8-acacia-96.png', 'icons8-bamboo-96.png']);
            
            // Add staggered icons along straight path 2 (Projects)
            addStraightScenery(y2_checkpoint, y2_end, ['icons8-city-96.png', 'icons8-school-96.png', 'icons8-highway-96.png', 'icons8-skyscrapers-96.png']);

            // Add staggered icons along straight path 3 (Career Path)
            addStraightScenery(y3_checkpoint, y3_end, ['icons8-school-96.png', 'icons8-city-96.png']);
            
            // Add staggered icons along straight path 4 (Contact)
            addStraightScenery(y4_checkpoint, y4_end, ['icons8-theme-park-96.png', 'icons8-lake-96.png']);
            
            elements.forEach(el => {
                const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
                img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', el.href);
                img.setAttribute('x', el.x);
                img.setAttribute('y', el.y);
                img.setAttribute('width', el.w);
                img.setAttribute('height', el.h);
                img.setAttribute('opacity', '0.65');
                img.classList.add('scenery-icon');
                if (el.isWind) {
                    img.classList.add('wind-icon');
                }
                landscapeGroup.appendChild(img);
            });
        }
    }

    layoutRoad();
    
    function updateFlight() {
        if (window.innerWidth <= 768) return;

        const wrapperRect = wrapper.getBoundingClientRect();
        const h = wrapperRect.height + (canvasPadding * 2);
        
        // Scroll coordinate mapping: screen center Y relative to wrapper top + top canvas padding
        const screenCenterY = (window.innerHeight / 2) - wrapperRect.top + canvasPadding;
        
        let pct = screenCenterY / h;
        pct = Math.max(0, Math.min(pct, 1));
        
        const pathLength = pathFg.getTotalLength();
        const distance = pct * pathLength;
        
        const point = pathFg.getPointAtLength(distance);
        
        // Compute orientation (tangent) avoiding edge jitter
        let angle = 0;
        if (distance < pathLength - 2) {
            const lookAheadPoint = pathFg.getPointAtLength(distance + 2);
            angle = Math.atan2(lookAheadPoint.y - point.y, lookAheadPoint.x - point.x) * 180 / Math.PI;
        } else {
            const lookBehindPoint = pathFg.getPointAtLength(distance - 2);
            angle = Math.atan2(point.y - lookBehindPoint.y, point.x - lookBehindPoint.x) * 180 / Math.PI;
        }
        
        // 1. Move and rotate custom airplane
        paperPlane.setAttribute('transform', `translate(${point.x}, ${point.y}) rotate(${angle})`);
        
        // 2. Color active track overlay progress
        pathFg.style.strokeDasharray = pathLength;
        pathFg.style.strokeDashoffset = pathLength - distance;

        // 3. Dynamic color transition for path & plane glow based on exact checkpoint Y values
        const coords = window.yCoords || { y2_checkpoint: 500, y3_checkpoint: 1000, y4_checkpoint: 1500 };
        let activeColor = '#0ea5e9';
        if (point.y < coords.y2_checkpoint) {
            activeColor = '#0ea5e9'; // Skills - Sky Blue
        } else if (point.y >= coords.y2_checkpoint && point.y < coords.y3_checkpoint) {
            activeColor = '#22c55e'; // Deploy/Projects - Green
        } else if (point.y >= coords.y3_checkpoint && point.y < coords.y4_checkpoint) {
            activeColor = '#8b5cf6'; // Career - Purple
        } else {
            activeColor = '#db2777'; // Contact - Pink
        }

        pathFg.style.stroke = activeColor;
        paperPlane.style.filter = `drop-shadow(0 0 6px ${activeColor})`;
        
        // 4. Toggles active checkpoints & components
        const checkpoints = window.journeyCheckpoints || [];
        checkpoints.forEach(cp => {
            const dotEl = document.getElementById(cp.id);
            const compEl = document.getElementById(cp.compId);
            
            const activePct = (cp.y / h) - 0.08;
            
            if (pct >= activePct) {
                if (dotEl) {
                    dotEl.classList.add('active');
                    dotEl.style.fill = cp.activeColor;
                }
                if (compEl) compEl.classList.add('active');
            } else {
                if (dotEl) {
                    dotEl.classList.remove('active');
                    dotEl.style.fill = ''; // reset
                }
                if (pct < 0.05 && compEl) {
                    compEl.classList.remove('active');
                }
            }
        });

        // Sync navigation links active styles
        syncNavActive(pct);
    }

    // Export functions globally to allow manual trigger upon accordion resizing
    window.layoutFlightRoad = layoutRoad;
    window.updateFlightPosition = updateFlight;

    window.addEventListener('scroll', updateFlight);
    window.addEventListener('resize', () => {
        layoutRoad();
        updateFlight();
    });
    updateFlight();
}

// --- Skills Collapsible Accordion Toggle Handler ---
function initSkillsAccordion() {
    const items = document.querySelectorAll('.skills-accordion .accordion-item');
    
    items.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (!header) return;

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Collapse all items
            items.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
            
            // Recalculate and redraw the flight track curves since card height changes dynamically
            setTimeout(() => {
                const layoutRoadFn = window.layoutFlightRoad;
                const updateFlightFn = window.updateFlightPosition;
                if (layoutRoadFn) layoutRoadFn();
                if (updateFlightFn) updateFlightFn();
            }, 320); // wait for CSS height transition (0.3s) to complete
        });
    });
}



// Sync navigation links active styles
function syncNavActive(pct) {
    const navLinks = document.querySelectorAll('.nav-links a');
    if (navLinks.length === 0) return;

    let activeIdx = 0;
    if (pct < 0.12) activeIdx = 0; // Genesis (Hero)
    else if (pct >= 0.12 && pct < 0.35) activeIdx = 1; // Skills Accordion
    else if (pct >= 0.35 && pct < 0.62) activeIdx = 2; // Deployments/Projects Showcase
    else if (pct >= 0.62 && pct < 0.86) activeIdx = 3; // Career Path
    else activeIdx = 4; // Contact Endpoint

    navLinks.forEach((nav, idx) => {
        if (idx === activeIdx) nav.classList.add('active');
        else nav.classList.remove('active');
    });
}

// --- Grafana Live Metrics Simulator ---
function initMetricsSimulator() {
    const latencyVal = document.getElementById('metric-lat');
    const loadVal = document.getElementById('metric-load');

    if (!latencyVal && !loadVal) return;

    setInterval(() => {
        if (latencyVal) {
            const lat = Math.floor(18 + Math.random() * 12);
            latencyVal.textContent = lat + ' ms';
        }
        if (loadVal) {
            const load = (7.8 + Math.random() * 4.5).toFixed(1);
            loadVal.textContent = load + '%';
        }
    }, 2000);
}

// --- Contact API Form Submit Handler ---
function initContactForm() {
    const form = document.querySelector('.pastel-api-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.children[0].children[0].value;
        const email = form.children[0].children[1].value;
        const message = form.children[1].value;

        // Custom API styled response payload
        const successMessage = `HTTP/1.1 201 Created\nContent-Type: application/json\n\n{\n  "status": "success",\n  "data": {\n    "sender_name": "${name}",\n    "email_status": "queued_for_delivery",\n    "message": "Cám ơn bạn đã gửi tin nhắn! Tôi sẽ phản hồi lại sớm."\n  }\n}`;
        alert(successMessage);
        
        form.reset();
    });
}

// --- Smooth Navigation Scrolling ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
});

// --- Projects Collapsible Accordion Toggle Handler ---
function initProjectsAccordion() {
    const cards = document.querySelectorAll('.projects-detailed-list .project-detail-card');
    
    cards.forEach(card => {
        const header = card.querySelector('.proj-card-header');
        if (!header) return;

        header.addEventListener('click', () => {
            // Toggle active state of clicked project card (collapses/expands body & footer in CSS)
            card.classList.toggle('active');
            
            // Recalculate flight road curves dynamically
            setTimeout(() => {
                const layoutRoadFn = window.layoutFlightRoad;
                const updateFlightFn = window.updateFlightPosition;
                if (layoutRoadFn) layoutRoadFn();
                if (updateFlightFn) updateFlightFn();
            }, 420); // wait for CSS max-height transition to complete
        });
    });
}

// --- 3D Holographic Card Interactive Parallax ---
function initHeroParallax() {
    const card = document.getElementById('hero-kinetic-card');
    const heroVisual = document.querySelector('.hero-visual');
    if (!card || !heroVisual) return;

    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg tilt
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    heroVisual.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    heroVisual.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease-out';
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initHeroParallax();
    initFlightJourney();
    initSkillsAccordion();
    initProjectsAccordion();
    initMetricsSimulator();
    initContactForm();
});