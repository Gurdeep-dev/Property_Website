// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      if (nav) {
        nav.classList.toggle('active');
      }
    });

    // Close menu when a link is clicked
    if (nav) {
      nav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
          hamburger.classList.remove('active');
          nav.classList.remove('active');
        }
      });
    }
  }
});

let currentLandId = null;

// Function to load and display lands
async function loadLands() {
  try {
    const response = await fetch('/api/lands');
    const lands = await response.json();

    const landsContainer = document.getElementById('landsContainer');
    
    if (lands.length === 0) {
      landsContainer.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No properties available at the moment.</p>';
      return;
    }

    landsContainer.innerHTML = lands.map(land => `
      <div class="land-card">
        ${land.image ? `<img src="/uploads/images/${land.image}" alt="${land.title}" class="land-image">` : '<div class="land-image" style="display: flex; align-items: center; justify-content: center; background-color: #ccc;">No Image</div>'}
        <div class="land-card-content">
          <div class="land-price">₹${land.price.toLocaleString()}</div>
          <h3 class="land-title">${land.title}</h3>
          <div class="land-location">📍 ${land.location}</div>
          <div class="land-area">📏 ${land.area.toLocaleString()} sq. ft.</div>
          ${land.features && land.features.length > 0 ? `
            <div class="land-features">
              <strong>Features:</strong> ${land.features.join(', ')}
            </div>
          ` : ''}
          ${land.description ? `<p style="margin-bottom: 1rem; color: #666; font-size: 1.2rem;">${land.description}</p>` : ''}
          <div class="land-card-footer">
            <button class="btn" onclick="openInquiryModal('${land.id}', '${land.title}')">Send Inquiry</button>
            ${land.video ? `
              <a href="/uploads/videos/${land.video}" target="_blank" class="btn" style="font-weight: 700; text-align: center;">View Video</a>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading lands:', error);
    document.getElementById('landsContainer').innerHTML = '<p style="text-align: center; color: red;">Error loading properties.</p>';
  }
}

// Open inquiry modal
function openInquiryModal(landId, landTitle) {
  currentLandId = landId;
  const modal = document.getElementById('inquiryModal');
  const form = document.getElementById('inquiryForm');
  form.dataset.landId = landId || '';
  form.dataset.landTitle = landTitle || 'General Inquiry';
  
  // Reset the form
  form.reset();
  const messageDiv = document.getElementById('formMessage');
  messageDiv.className = 'alert';
  messageDiv.textContent = '';
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  const modal = document.getElementById('inquiryModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Toggle FAQ items
function toggleFAQ(button) {
  const faqItem = button.closest('.faq-item');
  const answer = faqItem.querySelector('.faq-answer');
  
  // Close all other FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    if (item !== faqItem) {
      item.querySelector('.faq-question').classList.remove('active');
      item.querySelector('.faq-answer').classList.remove('active');
    }
  });
  
  // Toggle current item
  button.classList.toggle('active');
  answer.classList.toggle('active');
}

// Auto-show inquiry modal after 5 seconds
function autoShowInquiryModal() {
  setTimeout(() => {
    const modal = document.getElementById('inquiryModal');
    if (modal && window.scrollY < window.innerHeight * 2) {
      openInquiryModal(null, 'General Inquiry');
    }
  }, 5000);
}

// Document ready
document.addEventListener('DOMContentLoaded', () => {
  // Close modal when clicking X
  const closeBtn = document.querySelector('.close-modal');
  if (closeBtn) {
    closeBtn.onclick = closeModal;
  }

  // Close modal when clicking outside
  window.onclick = (event) => {
    const modal = document.getElementById('inquiryModal');
    if (event.target === modal) {
      closeModal();
    }
  };

  // Handle form submission
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.onsubmit = async (e) => {
      e.preventDefault();

      const formData = {
        landId: inquiryForm.dataset.landId,
        landTitle: inquiryForm.dataset.landTitle,
        name: document.getElementById('inquirerName').value,
        email: document.getElementById('inquirerEmail').value,
        phone: document.getElementById('inquirerPhone').value,
        message: document.getElementById('inquiryMessage').value
      };

      try {
        const response = await fetch('/api/inquiry/create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        const result = await response.json();
        const messageDiv = document.getElementById('formMessage');

        if (result.success) {
          messageDiv.className = 'alert success';
          messageDiv.textContent = '✓ Inquiry sent successfully! We will contact you soon.';
          inquiryForm.reset();
          setTimeout(closeModal, 2000);
        } else {
          messageDiv.className = 'alert error';
          messageDiv.textContent = '✗ Error sending inquiry. Please try again.';
        }
      } catch (error) {
        console.error('Error sending inquiry:', error);
        const messageDiv = document.getElementById('formMessage');
        messageDiv.className = 'alert error';
        messageDiv.textContent = '✗ Error sending inquiry. Please try again.';
      }
    };
  }

  // Load lands on page load
  loadLands();
  
  // Auto-show inquiry modal after 5 seconds
  autoShowInquiryModal();
});
