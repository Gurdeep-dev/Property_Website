// Admin panel functionality

// ==================== AUTHENTICATION HANDLING ====================
// Get auth token from localStorage or URL query parameter
function getAuthToken() {
  let token = localStorage.getItem('adminToken');
  
  // If not in localStorage, try to get from URL query parameter
  if (!token) {
    const urlParams = new URLSearchParams(window.location.search);
    token = urlParams.get('token');
    if (token) {
      localStorage.setItem('adminToken', token);
    }
  }
  
  return token;
}

// Handle authentication errors (401 Unauthorized)
function handleAuthError() {
  console.warn('Authentication failed or token expired');
  localStorage.removeItem('adminToken');
  alert('Your session has expired. Please login again.');
  window.location.href = '/admin-login';
}

// Redirect to login if not authenticated
function checkAuth() {
  const token = getAuthToken();
  if (!token) {
    window.location.href = '/admin-login';
  }
}

// Add auth token to fetch headers
function getFetchHeaders(isFormData = false) {
  const headers = {
    'Authorization': `Bearer ${getAuthToken()}`
  };
  
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
}

// Enhanced fetch wrapper to handle auth errors
async function fetchWithAuth(url, options = {}) {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getFetchHeaders(!options.body || typeof options.body === 'string'),
        ...options.headers
      }
    });

    // If unauthorized, logout
    if (response.status === 401) {
      handleAuthError();
      return null;
    }

    return response;
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin-login';
  }
}

// Check authentication on page load
checkAuth();

// ==================== SECTION SWITCHING ====================
// Switch between sections
document.addEventListener('DOMContentLoaded', () => {
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;

      // Remove active class from all links
      sidebarLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Hide all sections
      const sections = document.querySelectorAll('.admin-section');
      sections.forEach(s => s.classList.remove('active'));

      // Show selected section
      document.getElementById(section).classList.add('active');

      // Load data for specific sections
      if (section === 'manage-lands') {
        loadManageLands();
      } else if (section === 'inquiries') {
        loadInquiries();
      }
    });
  });

  // Handle form submission for adding land
  document.getElementById('addLandForm').addEventListener('submit', handleAddLand);

  // Handle edit form submission
  document.getElementById('editLandForm').addEventListener('submit', handleEditLand);

  // Load lands on page load
  loadManageLands();
});

// Add Land
async function handleAddLand(e) {
  debugger;
  e.preventDefault();

  const formData = new FormData();
  formData.append('title', document.getElementById('landTitle').value);
  formData.append('location', document.getElementById('landLocation').value);
  formData.append('area', document.getElementById('landArea').value);
  formData.append('price', document.getElementById('landPrice').value);
  formData.append('description', document.getElementById('landDescription').value);
  formData.append('features', document.getElementById('landFeatures').value);
  formData.append('image', document.getElementById('landImage').files[0]);
  
  // Debug: Check if video file exists
  const videoInput = document.getElementById('landVideo');
  console.log('Video input element:', videoInput);
  console.log('Video files:', videoInput.files);
  if (videoInput.files[0]) {
    console.log('Video file name:', videoInput.files[0].name);
    console.log('Video file size:', videoInput.files[0].size);
    console.log('Video file type:', videoInput.files[0].type);
    formData.append('video', videoInput.files[0]);
  } else {
    console.log('⚠️ No video file selected');
  }

  // Debug: Log all formData entries
  console.log('FormData entries:');
  for (let pair of formData.entries()) {
    console.log(pair[0], ':', pair[1]);
  }

  try {
    const response = await fetch('/api/admin/upload-land', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: formData
    });

    const result = await response.json();
    const messageDiv = document.getElementById('addLandMessage');

    if (result.success) {
      messageDiv.className = 'alert success';
      messageDiv.textContent = '✓ Land added successfully!';
      document.getElementById('addLandForm').reset();
      setTimeout(() => {
        messageDiv.style.display = 'none';
      }, 3000);
    } else {
      messageDiv.className = 'alert error';
      messageDiv.textContent = '✗ Error adding land: ' + result.error;
    }
  } catch (error) {
    console.error('Error adding land:', error);
    const messageDiv = document.getElementById('addLandMessage');
    messageDiv.className = 'alert error';
    messageDiv.textContent = '✗ Error adding land. Please try again.';
  }
}

// Load Manage Lands
async function loadManageLands() {
  try {
    const response = await fetch('/api/admin/all', {
      headers: getFetchHeaders()
    });
    const lands = await response.json();

    const tbody = document.getElementById('landsTableBody');

    if (lands.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No lands added yet.</td></tr>';
      return;
    }

    tbody.innerHTML = lands.map(land => `
      <tr>
        <td>${land.title}</td>
        <td>${land.location}</td>
        <td>${land.area.toLocaleString()}</td>
        <td>₹${land.price.toLocaleString()}</td>
        <td>
          <button class="btn" onclick="openEditModal('${land.id}')">Edit</button>
          <button class="btn btn-primary" onclick="deleteLand('${land.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading lands:', error);
    document.getElementById('landsTableBody').innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Error loading lands.</td></tr>';
  }
}

// Open Edit Modal
async function openEditModal(landId) {
  try {
    const response = await fetch(`/api/admin/detail/${landId}`, {
      headers: getFetchHeaders()
    });
    const land = await response.json();

    document.getElementById('editLandId').value = land.id;
    document.getElementById('editLandTitle').value = land.title;
    document.getElementById('editLandLocation').value = land.location;
    document.getElementById('editLandArea').value = land.area;
    document.getElementById('editLandPrice').value = land.price;
    document.getElementById('editLandDescription').value = land.description || '';

    document.getElementById('editLandModal').style.display = 'block';
  } catch (error) {
    console.error('Error fetching land details:', error);
  }
}

// Close Edit Modal
function closeEditModal() {
  document.getElementById('editLandModal').style.display = 'none';
}

// Handle Edit Land
async function handleEditLand(e) {
  e.preventDefault();

  const landId = document.getElementById('editLandId').value;
  const updateData = {
    title: document.getElementById('editLandTitle').value,
    location: document.getElementById('editLandLocation').value,
    area: document.getElementById('editLandArea').value,
    price: document.getElementById('editLandPrice').value,
    description: document.getElementById('editLandDescription').value
  };

  try {
    const response = await fetch(`/api/admin/${landId}`, {
      method: 'PUT',
      headers: getFetchHeaders(),
      body: JSON.stringify(updateData)
    });

    const result = await response.json();

    if (result.success) {
      alert('Land updated successfully!');
      closeEditModal();
      loadManageLands();
    } else {
      alert('Error updating land: ' + result.error);
    }
  } catch (error) {
    console.error('Error updating land:', error);
    alert('Error updating land. Please try again.');
  }
}

// Delete Land
async function deleteLand(landId) {
  if (confirm('Are you sure you want to delete this land? This action cannot be undone.')) {
    try {
      const response = await fetch(`/api/admin/${landId}`, {
        method: 'DELETE',
        headers: getFetchHeaders()
      });
      const result = await response.json();

      if (result.success) {
        alert('Land deleted successfully!');
        loadManageLands();
      } else {
        alert('Error deleting land: ' + result.error);
      }
    } catch (error) {
      console.error('Error deleting land:', error);
      alert('Error deleting land. Please try again.');
    }
  }
}

// Load Inquiries
async function loadInquiries() {
  try {
    const response = await fetch('/api/inquiry/all', {
      headers: getFetchHeaders()
    });
    const inquiries = await response.json();

    const tbody = document.getElementById('inquiriesTableBody');

    if (inquiries.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No inquiries yet.</td></tr>';
      return;
    }

    tbody.innerHTML = inquiries.map(inquiry => `
      <tr>
        <td>${inquiry.name}</td>
        <td><a href="mailto:${inquiry.email}">${inquiry.email}</a></td>
        <td><a href="tel:${inquiry.phone}">${inquiry.phone}</a></td>
        <td>${inquiry.landTitle}</td>
        <td>${new Date(inquiry.createdAt).toLocaleDateString()}</td>
        <td>
          <select onchange="updateInquiryStatus('${inquiry.id}', this.value)">
            <option value="new" ${inquiry.status === 'new' ? 'selected' : ''}>New</option>
            <option value="contacted" ${inquiry.status === 'contacted' ? 'selected' : ''}>Contacted</option>
            <option value="resolved" ${inquiry.status === 'resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </td>
        <td>
          <button class="btn" onclick="viewInquiryDetails('${inquiry.id}')">View</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading inquiries:', error);
    document.getElementById('inquiriesTableBody').innerHTML = '<tr><td colspan="7" style="text-align: center; color: red;">Error loading inquiries.</td></tr>';
  }
}

// Update Inquiry Status
async function updateInquiryStatus(inquiryId, status) {
  try {
    const response = await fetch(`/api/inquiry/${inquiryId}/status`, {
      method: 'PUT',
      headers: {
        ...getFetchHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    });

    const result = await response.json();

    if (result.success) {
      alert('Status updated successfully!');
    } else {
      alert('Error updating status: ' + result.error);
    }
  } catch (error) {
    console.error('Error updating status:', error);
    alert('Error updating status. Please try again.');
  }
}

// View Inquiry Details
function viewInquiryDetails(inquiryId) {
  fetch('/api/inquiry/all', {
    headers: getFetchHeaders()
  })
    .then(res => res.json())
    .then(inquiries => {
      const inquiry = inquiries.find(i => i.id === inquiryId);
      if (inquiry) {
        alert(`
Inquiry Details:

Name: ${inquiry.name}
Email: ${inquiry.email}
Phone: ${inquiry.phone}
Land: ${inquiry.landTitle}
Message: ${inquiry.message}
Date: ${new Date(inquiry.createdAt).toLocaleString()}
        `);
      }
    });
}

// Close modal when clicking X
document.addEventListener('DOMContentLoaded', () => {
  const closeButtons = document.querySelectorAll('.close-modal');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      this.closest('.modal').style.display = 'none';
    });
  });

  window.onclick = (event) => {
    const modal = document.getElementById('editLandModal');
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
});
