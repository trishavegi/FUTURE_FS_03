// ==================== MOBILE MENU ====================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ==================== BOOKINGS STORAGE ====================
let bookings = JSON.parse(localStorage.getItem('glowSalonBookings')) || [];

function saveBookings() {
  localStorage.setItem('glowSalonBookings', JSON.stringify(bookings));
}

// ==================== BOOKING MODAL ====================
const bookingModal = document.getElementById('bookingModal');
const openModalBtns = document.querySelectorAll('#openModalBtn, #heroBookBtn, #aboutBookBtn, #ctaBookBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const bookingForm = document.getElementById('bookingForm');

function openBookingModal() {
  bookingModal.style.display = 'flex';
}

function closeBookingModal() {
  bookingModal.style.display = 'none';
}

openModalBtns.forEach(btn => {
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  }
});

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', closeBookingModal);
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;

    if (!name || !email || !phone || !service || !date || !time) {
      alert('Please fill all fields to book your session ✨');
      return;
    }
    
    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    const newBooking = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      service: service,
      date: date,
      time: time,
      createdAt: new Date().toLocaleString()
    };

    bookings.unshift(newBooking);
    saveBookings();

    alert(`Thank you ${name}! Your ${service} appointment on ${date} at ${time} has been booked. We'll contact you at ${email} to confirm. Glow on!`);
    
    bookingForm.reset();
    closeBookingModal();
  });
}

const dateInput = document.getElementById('bookingDate');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ==================== VIRTUAL CONSULTATION ====================
const consultModal = document.getElementById('consultationModal');
const consultBtns = document.querySelectorAll('#consultationNavBtn, #heroConsultBtn');
const closeConsult = document.getElementById('closeConsultModal');
const consultForm = document.getElementById('consultForm');

function openConsultModal() {
  consultModal.style.display = 'flex';
}

function closeConsultModal() {
  consultModal.style.display = 'none';
}

consultBtns.forEach(btn => {
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openConsultModal();
    });
  }
});

if (closeConsult) {
  closeConsult.addEventListener('click', closeConsultModal);
}

if (consultForm) {
  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('consultName').value.trim();
    const email = document.getElementById('consultEmail').value.trim();
    const phone = document.getElementById('consultPhone').value.trim();
    const topic = document.getElementById('consultTopic').value;
    const message = document.getElementById('consultMessage').value;
    const consultType = document.querySelector('input[name="consultType"]:checked');
    
    if (!name || !email || !phone || !topic) {
      alert('Please fill all required fields');
      return;
    }
    
    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    
    const consultDetails = {
      name: name,
      email: email,
      phone: phone,
      topic: topic,
      message: message,
      consultType: consultType ? consultType.value : 'Video Call',
      requestedAt: new Date().toLocaleString()
    };
    
    let consultations = JSON.parse(localStorage.getItem('glowSalonConsultations')) || [];
    consultations.unshift(consultDetails);
    localStorage.setItem('glowSalonConsultations', JSON.stringify(consultations));
    
    alert(`Thank you ${name}! Your virtual consultation request has been received. Our beauty expert will contact you via ${consultType ? consultType.value : 'your preferred method'} within 24 hours at ${email} or ${phone}.`);
    
    consultForm.reset();
    closeConsultModal();
  });
}

// ==================== ADMIN PANEL ====================
const adminLoginModal = document.getElementById('adminLoginModal');
const adminDashboardModal = document.getElementById('adminDashboardModal');
const adminPanelBtn = document.getElementById('adminPanelBtn');
const closeAdminModalBtn = document.getElementById('closeAdminModalBtn');
const closeDashboardBtn = document.getElementById('closeDashboardBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const clearAllBookingsBtn = document.getElementById('clearAllBookingsBtn');

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

if (adminPanelBtn) {
  adminPanelBtn.addEventListener('click', (e) => {
    e.preventDefault();
    adminLoginModal.style.display = 'flex';
  });
}

if (closeAdminModalBtn) {
  closeAdminModalBtn.addEventListener('click', () => {
    adminLoginModal.style.display = 'none';
  });
}

if (closeDashboardBtn) {
  closeDashboardBtn.addEventListener('click', () => {
    adminDashboardModal.style.display = 'none';
  });
}

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value.trim();

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      adminLoginModal.style.display = 'none';
      displayAdminDashboard();
      adminDashboardModal.style.display = 'flex';
      adminLoginForm.reset();
    } else {
      alert('Invalid credentials! Use admin / admin123');
    }
  });
}

function displayAdminDashboard() {
  const bookingsListDiv = document.getElementById('bookingsList');
  const totalCountSpan = document.getElementById('totalBookingsCount');
  
  totalCountSpan.textContent = bookings.length;
  
  if (bookings.length === 0) {
    bookingsListDiv.innerHTML = '<div class="empty-bookings"><i class="fas fa-calendar-times"></i><p>No bookings yet. Customers will appear here when they book appointments.</p></div>';
    return;
  }
  
  bookingsListDiv.innerHTML = '';
  
  bookings.forEach((booking) => {
    const bookingCard = document.createElement('div');
    bookingCard.className = 'booking-card';
    bookingCard.innerHTML = `
      <h4><i class="fas fa-user"></i> ${escapeHtml(booking.name)}</h4>
      <p><i class="fas fa-envelope"></i> ${escapeHtml(booking.email)}</p>
      <p><i class="fas fa-phone"></i> ${escapeHtml(booking.phone)}</p>
      <p><i class="fas fa-spa"></i> <strong>Service:</strong> ${escapeHtml(booking.service)}</p>
      <p><i class="fas fa-calendar-day"></i> <strong>Date:</strong> ${escapeHtml(booking.date)}</p>
      <p><i class="fas fa-clock"></i> <strong>Time:</strong> ${escapeHtml(booking.time)}</p>
      <p><i class="fas fa-history"></i> <strong>Booked on:</strong> ${escapeHtml(booking.createdAt)}</p>
      <div class="booking-actions">
        <button class="delete-booking-btn" data-id="${booking.id}"><i class="fas fa-trash-alt"></i> Delete</button>
      </div>
    `;
    bookingsListDiv.appendChild(bookingCard);
  });
  
  document.querySelectorAll('.delete-booking-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const bookingId = parseInt(btn.getAttribute('data-id'));
      if (confirm('Are you sure you want to delete this booking?')) {
        bookings = bookings.filter(booking => booking.id !== bookingId);
        saveBookings();
        displayAdminDashboard();
        alert('Booking deleted successfully!');
      }
    });
  });
}

if (clearAllBookingsBtn) {
  clearAllBookingsBtn.addEventListener('click', () => {
    if (bookings.length === 0) {
      alert('No bookings to clear.');
      return;
    }
    if (confirm('⚠️ WARNING: This will delete ALL bookings. Are you absolutely sure?')) {
      bookings = [];
      saveBookings();
      displayAdminDashboard();
      alert('All bookings have been cleared.');
    }
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==================== CLOSE MODALS ON CLICK OUTSIDE ====================
window.addEventListener('click', (e) => {
  if (e.target === bookingModal) {
    closeBookingModal();
  }
  if (e.target === consultModal) {
    closeConsultModal();
  }
  if (e.target === adminLoginModal) {
    adminLoginModal.style.display = 'none';
  }
  if (e.target === adminDashboardModal) {
    adminDashboardModal.style.display = 'none';
  }
});

// ==================== ACTIVE NAVIGATION HIGHLIGHT ====================
const sections = document.querySelectorAll('section');
const navLinkItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  const scrollPos = window.scrollY + 120;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinkItems.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${current}`) {
      link.classList.add('active');
    } else if (current === '' && link.getAttribute('href') === '#') {
      link.classList.add('active');
    }
  });
});