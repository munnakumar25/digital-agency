// script.js - JavaScript for Digital Agency Platform

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const offsetTop = targetSection.offsetTop - 70; // Adjust for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (name && email && message) {
            // In a real application, you would send this data to a server
            alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);

            // Clear the form
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Intersection Observer for animations
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Blog read more functionality (placeholder)
    const readMoreButtons = document.querySelectorAll('.card .btn-outline-primary');
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Blog functionality would open the full article here.');
        });
    });

    // Testimonial carousel auto-play
    const testimonialCarousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'), {
        interval: 5000, // Change slide every 5 seconds
        wrap: true
    });

    // Dark/Light mode toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', function () {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Add some interactive effects
    document.addEventListener('mousemove', function (e) {
        const cursor = document.querySelector('.hero-section');
        if (cursor) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            cursor.style.background = `linear-gradient(135deg, rgba(102, 126, 234, ${0.8 + x * 0.2}) 0%, rgba(118, 75, 162, ${0.8 + y * 0.2}) 100%)`;
        }
    });

    // ==================== Sketch AI Chatbot Setup ====================
    initializeSketchChatbot();
});

// Sketch AI Chatbot Initialization
function initializeSketchChatbot() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const closeChatbot = document.getElementById('close-chatbot');
    const chatbotWidget = document.getElementById('chatbot-widget');
    const sendBtn = document.getElementById('send-btn');
    const chatbotInput = document.getElementById('chatbot-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    const whatsappBtn = document.getElementById('whatsapp-btn');

    // Predefined responses based on keywords
    const responses = {
        'hello': 'Hey there! 👋 I\'m Sketch, your AI assistant. How can I help you today?',
        'hi': 'Hey! 👋 What can I help you with?',
        'help': 'I can help you with information about our services, pricing, or answer general questions. What would you like to know?',
        'services': 'We offer: Web Development, Digital Marketing, Graphic Design, and more! Would you like to know more about any specific service?',
        'price': 'Please visit our contact section or use WhatsApp to discuss pricing directly with our team!',
        'contact': 'You can reach us via WhatsApp, email at info@digitalagency.com, or call +1 (555) 123-4567',
        'whatsapp': 'Great! Click the WhatsApp button below to chat with us directly on WhatsApp.',
        'team': 'We\'re a dedicated team of experts in web development, marketing, and design. Want to know more?',
        'project': 'Tell me about your project! What would you like to build or improve?',
        'default': 'That\'s interesting! 🤔 Feel free to ask me about our services, or use WhatsApp to chat with our team directly!'
    };

    // Toggle chatbot visibility
    chatbotToggle.addEventListener('click', () => {
        chatbotWidget.classList.toggle('active');
        chatbotToggle.classList.toggle('hidden');
        if (chatbotWidget.classList.contains('active')) {
            chatbotInput.focus();
        }
    });

    // Close chatbot
    closeChatbot.addEventListener('click', () => {
        chatbotWidget.classList.remove('active');
        chatbotToggle.classList.remove('hidden');
    });

    // Send message functionality
    function sendMessage() {
        const message = chatbotInput.value.trim();

        if (message === '') return;

        // Add user message to chat
        addMessage(message, 'user');
        chatbotInput.value = '';

        // Simulate bot response with slight delay
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 500);
    }

    // Send message on Enter key
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);

        const messagePara = document.createElement('p');
        messagePara.textContent = text;

        messageDiv.appendChild(messagePara);
        messagesContainer.appendChild(messageDiv);

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Generate bot response
    function generateBotResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // Check for keyword matches
        for (const [key, response] of Object.entries(responses)) {
            if (message.includes(key)) {
                return response;
            }
        }

        // Default response
        return responses.default;
    }

    // WhatsApp integration
    whatsappBtn.addEventListener('click', () => {
        const phoneNumber = '+97492902760'; // Replace with your WhatsApp number
        const message = encodeURIComponent('Hi! I\'m interested in your services. Can you help me?');
        const whatsappLink = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${message}`;

        window.open(whatsappLink, '_blank');
    });

    // Initialize with welcome message
    console.log('Sketch AI Chatbot initialized ✨');
}