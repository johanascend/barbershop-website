// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-dark-950/95', 'backdrop-blur-md', 'py-4', 'shadow-lg', 'border-b', 'border-white/5');
    navbar.classList.remove('bg-transparent', 'py-6');
  } else {
    navbar.classList.remove('bg-dark-950/95', 'backdrop-blur-md', 'py-4', 'shadow-lg', 'border-b', 'border-white/5');
    navbar.classList.add('bg-transparent', 'py-6');
  }
});

// ==================== MOBILE MENU ====================
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // toggle icon between menu and x
    const icon = mobileBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
      icon.setAttribute('data-lucide', 'menu');
    } else {
      icon.setAttribute('data-lucide', 'x');
    }
    lucide.createIcons(); // re-render icon
  });
}

// ==================== AI STYLIST CHAT (MOCK) ====================
const aiBtn = document.getElementById('ai-stylist-btn');
const aiModal = document.getElementById('ai-modal');
const closeAi = document.getElementById('close-ai-modal');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');
const chatMessages = document.getElementById('chat-messages');

// Predefined mock responses
const mockResponses = [
  "A textured crop works great for oval faces.",
  "For round faces, a high fade with volume on top adds structure.",
  "Beard balm will keep your beard soft and styled.",
  "We recommend booking a consultation first!",
  "The pompadour is timeless – ask your barber for a modern take."
];

function addMessage(text, isUser = false) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `flex ${isUser ? 'justify-end' : 'justify-start'}`;
  msgDiv.innerHTML = `
    <div class="max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
      isUser 
        ? 'bg-gold-500 text-dark-900 rounded-tr-none' 
        : 'bg-dark-800 text-gray-200 border border-white/5 rounded-tl-none'
    }">${text}</div>
  `;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, true);
  chatInput.value = '';

  // Simulate "typing" indicator
  const typingDiv = document.createElement('div');
  typingDiv.className = 'flex justify-start';
  typingDiv.id = 'typing-indicator';
  typingDiv.innerHTML = `<div class="bg-dark-800 p-3 rounded-lg rounded-tl-none border border-white/5"><div class="flex gap-1"><div class="w-2 h-2 bg-gold-500 rounded-full animate-bounce"></div><div class="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-75"></div><div class="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-150"></div></div></div>`;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    document.getElementById('typing-indicator')?.remove();
    const randomIndex = Math.floor(Math.random() * mockResponses.length);
    addMessage(mockResponses[randomIndex]);
  }, 1200);
}

if (aiBtn) {
  aiBtn.addEventListener('click', () => {
    aiModal.classList.remove('hidden');
    aiModal.style.display = 'flex';
    aiBtn.style.display = 'none';
  });
}
if (closeAi) {
  closeAi.addEventListener('click', () => {
    aiModal.classList.add('hidden');
    aiBtn.style.display = 'flex';
  });
}
if (sendChat) {
  sendChat.addEventListener('click', sendMessage);
}
if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });
}

// ==================== BOOKING FORM ====================
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your request! We will confirm shortly.');
    bookingForm.reset();
  });
}

// ==================== NEWSLETTER FORM ====================
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks for subscribing!');
    newsletterForm.reset();
  });
}

// ==================== RE-RUN LUCIDE AFTER DYNAMIC CHANGES ====================
// (already called after toggling mobile menu; also needed after chat messages)
// We'll just call it after adding messages
const originalAddMessage = addMessage;
addMessage = function(text, isUser) {
  originalAddMessage(text, isUser);
  lucide.createIcons(); // for any icons inside new message (none, but safe)
};

// Also ensure any other dynamic content (like after typing) triggers lucide
// But we have no icons in messages, so not necessary.