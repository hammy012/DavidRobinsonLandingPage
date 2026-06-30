/* ==========================================
   David Robinson - Premium Website JS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===============
    // ===========================
    // Preloader
    // ==========================================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.style.overflow = 'auto';
        }, 800);
    });
    setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.style.overflow = 'auto';
    }, 3000);

    // ==========================================
    // Custom Cursor
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.12;
            outlineY += (mouseY - outlineY) * 0.12;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        const hoverElements = document.querySelectorAll('a, button, .service-card, .package-card, .strength-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '50px';
                cursorOutline.style.height = '50px';
                cursorOutline.style.borderColor = 'rgba(168, 85, 247, 0.6)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '36px';
                cursorOutline.style.height = '36px';
                cursorOutline.style.borderColor = 'rgba(168, 85, 247, 0.4)';
            });
        });
    }

    // ==========================================
    // Navigation
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    const sections = document.querySelectorAll('section[id]');
    function updateActiveNav() {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // ==========================================
    // Scroll Reveal Animation (Slow / Smooth)
    // ==========================================
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // Skill Bars Animation
    // ==========================================
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.getAttribute('data-width') + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    skillFills.forEach(fill => skillObserver.observe(fill));

    // ==========================================
    // Counter Animation
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCounter(target, count);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(num => counterObserver.observe(num));

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 60;
        const stepTime = 2000 / 60;
        function step() {
            current += increment;
            if (current >= target) { element.textContent = target; return; }
            element.textContent = Math.floor(current);
            setTimeout(step, stepTime);
        }
        step();
    }

    // ==========================================
    // Particle Background
    // ==========================================
    const particlesContainer = document.getElementById('particles');
    function createParticles() {
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                background: rgba(168, 85, 247, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: particleFloat ${Math.random() * 15 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particleFloat {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
            25% { transform: translate(${Math.random()*50-25}px, ${Math.random()*50-25}px) scale(1.2); opacity: 0.8; }
            50% { transform: translate(${Math.random()*80-40}px, ${Math.random()*80-40}px) scale(0.8); opacity: 0.3; }
            75% { transform: translate(${Math.random()*50-25}px, ${Math.random()*50-25}px) scale(1.1); opacity: 0.6; }
        }
    `;
    document.head.appendChild(particleStyle);
    createParticles();

    // ==========================================
    // Testimonials Slider
    // ==========================================
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const cards = track.querySelectorAll('.testimonial-card');
    let currentSlide = 0;
    const totalSlides = cards.length;

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    prevBtn.addEventListener('click', () => goToSlide((currentSlide - 1 + totalSlides) % totalSlides));
    nextBtn.addEventListener('click', () => goToSlide((currentSlide + 1) % totalSlides));

    let autoPlay = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
    const sliderEl = document.querySelector('.testimonials-slider');
    sliderEl.addEventListener('mouseenter', () => clearInterval(autoPlay));
    sliderEl.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
    });

    // ==========================================
    // INTERACTIVE CALENDAR BOOKING SYSTEM
    // ==========================================
    const calendarDays = document.getElementById('calendarDays');
    const calMonthYear = document.getElementById('calMonthYear');
    const calPrev = document.getElementById('calPrev');
    const calNext = document.getElementById('calNext');
    const timeSlotsGrid = document.getElementById('timeSlotsGrid');
    const selectedDateText = document.getElementById('selectedDateText');
    const continueBtn = document.getElementById('continueToStep2');

    let calDate = new Date();
    let selectedDate = null;
    let selectedTime = null;

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const timeSlots = [
        '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
        '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
        '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
        '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
        '5:00 PM'
    ];

    function renderCalendar() {
        const year = calDate.getFullYear();
        const month = calDate.getMonth();
        calMonthYear.textContent = `${monthNames[month]} ${year}`;

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();

        calendarDays.innerHTML = '';

        // Empty cells
        for (let i = 0; i < firstDay; i++) {
            const empty = document.createElement('div');
            empty.className = 'cal-day empty';
            calendarDays.appendChild(empty);
        }

        // Day cells
        for (let d = 1; d <= daysInMonth; d++) {
            const dayEl = document.createElement('button');
            dayEl.className = 'cal-day';
            dayEl.textContent = d;

            const thisDate = new Date(year, month, d);
            const isPast = thisDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const isSunday = thisDate.getDay() === 0;
            const isToday = thisDate.toDateString() === today.toDateString();

            if (isPast || isSunday) {
                dayEl.classList.add('disabled');
            } else {
                dayEl.addEventListener('click', () => selectDate(thisDate, dayEl));
            }

            if (isToday) dayEl.classList.add('today');

            if (selectedDate && thisDate.toDateString() === selectedDate.toDateString()) {
                dayEl.classList.add('selected');
            }

            calendarDays.appendChild(dayEl);
        }
    }

    function selectDate(date, el) {
        selectedDate = date;
        selectedTime = null;
        continueBtn.disabled = true;

        // Update UI
        calendarDays.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
        el.classList.add('selected');

        const formatted = `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
        selectedDateText.textContent = formatted;

        renderTimeSlots();
    }

    function renderTimeSlots() {
        timeSlotsGrid.innerHTML = '';
        // Simulate some slots as unavailable randomly
        const unavailableCount = Math.floor(Math.random() * 4) + 1;
        const unavailableIndices = new Set();
        while (unavailableIndices.size < unavailableCount) {
            unavailableIndices.add(Math.floor(Math.random() * timeSlots.length));
        }

        timeSlots.forEach((time, i) => {
            const slot = document.createElement('button');
            slot.className = 'time-slot';
            slot.textContent = time;

            if (unavailableIndices.has(i)) {
                slot.classList.add('unavailable');
            } else {
                slot.addEventListener('click', () => selectTimeSlot(time, slot));
            }

            timeSlotsGrid.appendChild(slot);
        });
    }

    function selectTimeSlot(time, el) {
        selectedTime = time;
        timeSlotsGrid.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        el.classList.add('selected');
        continueBtn.disabled = false;
    }

    calPrev.addEventListener('click', () => {
        calDate.setMonth(calDate.getMonth() - 1);
        renderCalendar();
    });

    calNext.addEventListener('click', () => {
        calDate.setMonth(calDate.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();

    // ==========================================
    // BOOKING STEPPER
    // ==========================================
    const steps = document.querySelectorAll('.booking-stepper .step');
    const connectors = document.querySelectorAll('.step-connector');
    const step1 = document.getElementById('bookingStep1');
    const step2 = document.getElementById('bookingStep2');
    const step3 = document.getElementById('bookingStep3');

    function goToBookingStep(stepNum) {
        step1.style.display = stepNum === 1 ? 'block' : 'none';
        step2.style.display = stepNum === 2 ? 'block' : 'none';
        step3.style.display = stepNum === 3 ? 'block' : 'none';

        steps.forEach((s, i) => {
            const sNum = i + 1;
            s.classList.remove('active', 'completed');
            if (sNum < stepNum) s.classList.add('completed');
            if (sNum === stepNum) s.classList.add('active');
        });

        connectors.forEach((c, i) => {
            c.classList.toggle('filled', i < stepNum - 1);
        });

        // Re-observe new scroll-reveal elements
        document.querySelectorAll('.scroll-reveal:not(.revealed)').forEach(el => revealObserver.observe(el));
    }

    continueBtn.addEventListener('click', () => {
        if (!selectedDate || !selectedTime) return;

        const formatted = `${dayNames[selectedDate.getDay()]}, ${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
        document.getElementById('summaryDate').textContent = formatted;
        document.getElementById('summaryTime').textContent = selectedTime;

        goToBookingStep(2);
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('changeDate').addEventListener('click', () => {
        goToBookingStep(1);
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Booking Form Submit
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formatted = `${dayNames[selectedDate.getDay()]}, ${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
        document.getElementById('confirmDate').textContent = formatted;
        document.getElementById('confirmTime').textContent = selectedTime;

        goToBookingStep(3);
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
        bookingForm.reset();
    });

    // ==========================================
    // AI CHATBOT (Smart Conversational)
    // ==========================================
    const chatbotTrigger = document.getElementById('chatbotTrigger');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotBody = document.getElementById('chatbotBody');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatbotFormContainer = document.getElementById('chatbotFormContainer');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotBack = document.getElementById('chatbotBack');
    const chatInputArea = document.getElementById('chatInputArea');
    const aiStatus = document.getElementById('aiStatus');
    const openIcon = document.querySelector('.open-icon');
    const closeIcon = document.querySelector('.close-icon');

    let chatbotOpen = false;
    let chatInitialized = false;

    // AI Knowledge Base
    const aiKnowledge = {
        greetings: ['hello', 'hi', 'hey', 'yo', 'sup', 'greetings', 'good morning', 'good afternoon', 'good evening'],
        services: ['service', 'offer', 'provide', 'help', 'what do you do', 'what can you do'],
        pricing: ['price', 'cost', 'how much', 'pricing', 'fee', 'charge', 'affordable', 'budget', 'rate'],
        packages: ['package', 'plan', 'tier', 'ignite', 'accelerate', 'dominate', 'vip'],
        booking: ['book', 'schedule', 'appointment', 'call', 'meeting', 'consult', 'consultation', 'session', 'free call'],
        contact: ['contact', 'reach', 'email', 'phone', 'number', 'address', 'location', 'where'],
        fitness: ['fitness', 'gym', 'workout', 'health', 'wellness', 'training', 'exercise', 'studio'],
        sales: ['sales', 'revenue', 'growth', 'selling', 'close', 'pipeline', 'lead', 'conversion'],
        leadership: ['leadership', 'team', 'manage', 'leader', 'coach', 'mentor', 'develop', 'build'],
        about: ['about', 'who', 'background', 'experience', 'bio', 'david', 'story'],
        thanks: ['thank', 'thanks', 'appreciate', 'great', 'awesome', 'perfect', 'wonderful'],
        bye: ['bye', 'goodbye', 'see you', 'later', 'take care', 'gotta go']
    };

    const aiResponses = {
        greetings: [
            "Hey there! 👋 Welcome! I'm David's AI assistant. How can I help you today?",
            "Hi! 🙌 Great to have you here. What are you looking to achieve? I can help with services, packages, or booking a call.",
            "Hello! 😊 I'm here to help you explore David's services. What brings you here today?"
        ],
        services: [
            "David offers 10 professional services:\n\n✅ Brand Consulting\n✅ Management Consulting\n✅ Change Management\n✅ Corporate Training\n✅ Team Building\n✅ Leadership Development\n✅ Life Coaching\n✅ Executive Coaching\n✅ Business Consulting\n✅ Lead Generation\n\nWould you like details on any specific service, or shall I book a free consultation?"
        ],
        pricing: [
            "Great question! David offers 3 VIP packages:\n\n🚀 <strong>Ignite</strong> — $497/mo (Starter)\n🔥 <strong>Accelerate</strong> — $997/mo (Most Popular)\n💎 <strong>Dominate</strong> — $2,497/mo (VIP)\n\nEach comes with different levels of access and support. The best way to find the right fit is to book a free strategy call — no pressure, just value. Want me to help you book one?"
        ],
        packages: [
            "Here's a quick breakdown of David's VIP packages:\n\n🚀 <strong>Ignite ($497/mo)</strong>\n• 2 strategy calls/month\n• Sales process audit\n• Email support\n\n🔥 <strong>Accelerate ($997/mo)</strong> ⭐ Most Popular\n• 4 strategy calls/month\n• Custom sales playbook\n• Team training sessions\n• Monthly performance review\n\n💎 <strong>Dominate ($2,497/mo)</strong>\n• Unlimited calls\n• On-site training\n• Revenue growth guarantee\n• VIP event access\n\nShall I help you book a call to discuss which one fits best?"
        ],
        booking: [
            "Absolutely! 🎯 You can book a free 30-minute strategy call with David. There are two ways:\n\n1️⃣ Use the calendar on this page — scroll down to 'Book Your Free Consultation'\n2️⃣ Fill out a quick form right here in the chat\n\nWhich would you prefer?"
        ],
        contact: [
            "Here's how to reach David:\n\n📧 <strong>Email:</strong> david@davidrobinson.com\n📞 <strong>Phone:</strong> +1 (555) 123-4567\n📍 <strong>Location:</strong> United States\n⏰ <strong>Response Time:</strong> Within 24 hours\n\nYou can also connect on LinkedIn, Twitter, and Instagram — links are in the footer! 🔗"
        ],
        fitness: [
            "David has deep roots in the fitness industry! 💪 He brings the mindset of both a coach and an operator:\n\n• Understands gym floor operations inside-out\n• Specializes in fitness software sales\n• CRE Agent for Healthcare & Wellness\n• Helps fitness businesses build repeatable sales systems\n• Expert at scaling wellness businesses sustainably\n\nAre you in the fitness industry? David would love to hear about your goals. Want to book a call?"
        ],
        sales: [
            "Sales is David's core expertise! 📈 He specializes in:\n\n• Building repeatable sales processes from the ground up\n• Training and developing high-performing sales teams\n• Consultative, relationship-driven selling\n• Revenue growth strategies for fitness businesses\n• Lead generation and pipeline optimization\n\nOne client saw their closing rate jump from 25% to 55% in one quarter! Want to see similar results? Let's book a call."
        ],
        leadership: [
            "Leadership development is a huge passion for David! 🌟\n\n• He's built and led teams from scratch\n• Creates cultures of accountability and trust\n• Develops managers into true leaders\n• Structured mentoring & training programs\n• Focus on discipline, communication, and execution\n\nAs he always says: 'The fundamentals—discipline, communication, and accountability—are what ultimately drive success.' 💪"
        ],
        about: [
            "David Robinson is a sales and leadership pro with deep roots in fitness & wellness! 🏆\n\n• 15+ years of experience\n• 200+ clients served\n• 50+ teams built\n• CRE Agent (Healthcare & Wellness)\n• Fitness Software Sales Executive\n\nHe's known for building strong teams, driving revenue growth, and leading with discipline. His approach is consultative and relationship-driven — focused on real value, not quick wins.\n\nWant to learn more? I can tell you about his services or book you a call!"
        ],
        thanks: [
            "You're welcome! 😊 Is there anything else I can help you with? I'm here anytime you need info about David's services, packages, or want to book a consultation.",
            "My pleasure! 🙏 Don't hesitate to ask if you need anything else. Have a great day!"
        ],
        bye: [
            "Take care! 👋 Remember, David's always open to connecting. You can book a free call anytime. Have an amazing day! 🌟",
            "Goodbye! 😊 Looking forward to helping you achieve your goals. Don't be a stranger!"
        ],
        default: [
            "That's a great question! 🤔 While I might not have the perfect answer for that specific topic, David definitely can help. He specializes in:\n\n• Sales leadership & team building\n• Fitness business consulting\n• Leadership development & coaching\n\nWould you like to book a free strategy call to discuss this directly with David? 📅",
            "I appreciate the question! For more detailed or specific answers, David himself would be the best person to chat with. Want me to help you book a free 30-minute call? 📞",
            "Interesting! That sounds like something David could help with. He loves diving deep into specific challenges. Shall I help you schedule a consultation?"
        ]
    };

    function initChat() {
        if (chatInitialized) return;
        chatInitialized = true;
        chatbotBody.innerHTML = '';
        addBotMessageWithDelay("Hey there! 👋 I'm David's AI assistant. I can help you explore services, check packages, or book a free consultation.", 300);
        addBotMessageWithDelay("What can I help you with today? You can type your question below or use the quick actions! 👇", 1200);
    }

    chatbotTrigger.addEventListener('click', () => {
        chatbotOpen = !chatbotOpen;
        chatbotWindow.classList.toggle('active', chatbotOpen);
        openIcon.style.display = chatbotOpen ? 'none' : 'flex';
        closeIcon.style.display = chatbotOpen ? 'flex' : 'none';
        if (chatbotOpen) initChat();
    });

    chatbotClose.addEventListener('click', () => {
        chatbotOpen = false;
        chatbotWindow.classList.remove('active');
        openIcon.style.display = 'flex';
        closeIcon.style.display = 'none';
    });

    // Quick Action Buttons
    document.querySelectorAll('.quick-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            const label = btn.textContent.trim();
            addUserMessage(label);
            handleAction(action);
        });
    });

    function handleAction(action) {
        showTypingIndicator();
        const delay = 800 + Math.random() * 600;

        setTimeout(() => {
            removeTypingIndicator();
            switch(action) {
                case 'book':
                    addBotMessage("Great choice! 🎯 Let me pull up a quick form for you. Fill in your details and David will reach out within 24 hours!");
                    setTimeout(() => {
                        chatbotBody.style.display = 'none';
                        chatInputArea.style.display = 'none';
                        chatbotFormContainer.style.display = 'block';
                    }, 800);
                    break;
                case 'services':
                    addBotMessage(aiResponses.services[0]);
                    break;
                case 'packages':
                    addBotMessage(aiResponses.packages[0]);
                    break;
                case 'contact':
                    addBotMessage(aiResponses.contact[0]);
                    break;
            }
        }, delay);
    }

    // Free Text Input - AI Processing
    chatSendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    function sendChatMessage() {
        const msg = chatInput.value.trim();
        if (!msg) return;

        addUserMessage(msg);
        chatInput.value = '';

        // Process with AI
        showTypingIndicator();
        aiStatus.textContent = '🧠 Thinking...';

        const delay = 1000 + Math.random() * 1000;
        setTimeout(() => {
            removeTypingIndicator();
            aiStatus.textContent = '🟢 Online — Ask me anything';
            const response = generateAIResponse(msg);
            addBotMessage(response);
        }, delay);
    }

    function generateAIResponse(userMsg) {
        const lower = userMsg.toLowerCase();

        for (const [category, keywords] of Object.entries(aiKnowledge)) {
            for (const keyword of keywords) {
                if (lower.includes(keyword)) {
                    const responses = aiResponses[category];
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }

        // Default response
        return aiResponses.default[Math.floor(Math.random() * aiResponses.default.length)];
    }

    function addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message user';
        msg.innerHTML = `<div class="message-bubble"><p>${escapeHtml(text)}</p></div>`;
        chatbotBody.appendChild(msg);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function addBotMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message bot';
        msg.innerHTML = `<div class="message-bubble"><p>${text.replace(/\n/g, '<br>')}</p></div>`;
        chatbotBody.appendChild(msg);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function addBotMessageWithDelay(text, delay) {
        setTimeout(() => {
            addBotMessage(text);
        }, delay);
    }

    function showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'chat-message bot';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="message-bubble">
                <div class="typing-indicator">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                </div>
            </div>
        `;
        chatbotBody.appendChild(indicator);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Chatbot Form
    chatbotBack.addEventListener('click', () => {
        chatbotFormContainer.style.display = 'none';
        chatbotBody.style.display = 'block';
        chatInputArea.style.display = 'block';
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    });

    chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        chatbotFormContainer.style.display = 'none';
        chatbotBody.style.display = 'block';
        chatInputArea.style.display = 'block';
        addBotMessage("🎉 <strong>Thank you!</strong> Your consultation request has been submitted successfully. David will personally reach out within 24 hours. Looking forward to helping you crush your goals! 💪");
        chatbotForm.reset();
    });

    // ==========================================
    // LEAD CAPTURE POPUP
    // ==========================================
    const leadPopup = document.getElementById('leadPopup');
    const leadPopupClose = document.getElementById('leadPopupClose');
    const leadForm = document.getElementById('leadForm');
    let leadPopupShown = false;

    // Show after 25 seconds on page
    setTimeout(() => {
        if (!leadPopupShown && !sessionStorage.getItem('leadDismissed')) {
            showLeadPopup();
        }
    }, 25000);

    // Exit intent detection (mouse leaves viewport top)
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 10 && !leadPopupShown && !sessionStorage.getItem('leadDismissed')) {
            showLeadPopup();
        }
    });

    function showLeadPopup() {
        leadPopupShown = true;
        leadPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function hideLeadPopup() {
        leadPopup.classList.remove('active');
        document.body.style.overflow = 'auto';
        sessionStorage.setItem('leadDismissed', 'true');
    }

    leadPopupClose.addEventListener('click', hideLeadPopup);
    leadPopup.addEventListener('click', (e) => {
        if (e.target === leadPopup) hideLeadPopup();
    });

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('leadName').value;

        // Show success state
        leadForm.innerHTML = `
            <div style="text-align:center; padding: 32px 0;">
                <div style="width:64px;height:64px;border-radius:50%;background:rgba(34,197,94,0.1);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
                    <i class="fas fa-check-circle" style="font-size:2rem;color:#22c55e;"></i>
                </div>
                <h4 style="margin-bottom:8px;">You're In, ${escapeHtml(name)}! 🎉</h4>
                <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px;">Check your inbox for the Sales Leadership Playbook. Your free strategy call bonus is on its way too!</p>
                <button class="btn btn-primary" onclick="document.getElementById('leadPopup').classList.remove('active'); document.body.style.overflow='auto';">
                    <span>Continue Browsing</span>
                </button>
            </div>
        `;
    });

    // ==========================================
    // Newsletter
    // ==========================================
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addNotification('✅ Successfully subscribed! Check your inbox.');
        newsletterForm.querySelector('input').value = '';
    });

    function addNotification(msg) {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed; top: 100px; right: 24px; padding: 16px 24px;
            background: rgba(20,20,30,0.95); backdrop-filter: blur(10px);
            border: 1px solid rgba(108,92,231,0.3); border-radius: 12px;
            color: #f0f0f5; font-size: 0.9rem; z-index: 5000;
            box-shadow: 0 8px 30px rgba(0,0,0,0.3);
            transform: translateX(120%); transition: transform 0.5s cubic-bezier(0.34,1.56,0.64,1);
        `;
        notif.textContent = msg;
        document.body.appendChild(notif);
        setTimeout(() => notif.style.transform = 'translateX(0)', 10);
        setTimeout(() => {
            notif.style.transform = 'translateX(120%)';
            setTimeout(() => notif.remove(), 500);
        }, 3000);
    }

    // ==========================================
    // Back to Top
    // ==========================================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // Smooth Scroll
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ==========================================
    // Tilt Effect
    // ==========================================
    if (window.innerWidth > 768) {
        document.querySelectorAll('[data-tilt]').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = (y - rect.height/2) / 20;
                const rotateY = (rect.width/2 - x) / 20;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // ==========================================
    // Parallax
    // ==========================================
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const heroContent = document.querySelector('.hero-content');
            const heroImage = document.querySelector('.hero-image');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
                heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
            }
            if (heroImage && scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${scrolled * 0.08}px)`;
            }
        });
    }

});
