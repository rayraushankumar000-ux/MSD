// script.js - JavaScript for Lost & Found Pro

// Search functionality for dashboard
function searchItems() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const activityItems = document.querySelectorAll('.activity-item');

    activityItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchInput)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Dynamic add fields for report forms
function addExtraField(formId) {
    const form = document.querySelector(`#${formId} .form-content`);
    const extraFields = form.querySelectorAll('.extra-field').length;

    if (extraFields < 3) { // Limit to 3 extra fields
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'form-group extra-field';

        fieldGroup.innerHTML = `
            <label class="form-label">Additional Detail ${extraFields + 1}</label>
            <input type="text" class="form-input" placeholder="e.g., Color, Brand, Serial Number" />
        `;

        // Insert before the submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        form.insertBefore(fieldGroup, submitBtn);
    } else {
        alert('Maximum 3 additional fields allowed.');
    }
}

// Form validation
function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    let errorMessage = '';

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = 'red';
            errorMessage += `${field.previousElementSibling ? field.previousElementSibling.textContent : 'Field'} is required.\n`;
        } else {
            field.style.borderColor = '';
        }
    });

    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            isValid = false;
            field.style.borderColor = 'red';
            errorMessage += 'Please enter a valid email address.\n';
        }
    });

    // Phone validation
    const phoneFields = form.querySelectorAll('input[type="tel"]');
    phoneFields.forEach(field => {
        if (field.value && !/^[\+]?[1-9][\d]{0,15}$/.test(field.value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            field.style.borderColor = 'red';
            errorMessage += 'Please enter a valid phone number.\n';
        }
    });

    // Date validation
    const dateFields = form.querySelectorAll('input[type="date"]');
    dateFields.forEach(field => {
        if (field.value) {
            const selectedDate = new Date(field.value);
            const today = new Date();
            if (selectedDate > today) {
                isValid = false;
                field.style.borderColor = 'red';
                errorMessage += 'Date cannot be in the future.\n';
            }
        }
    });

    if (!isValid) {
        alert('Please correct the following errors:\n' + errorMessage);
    }

    return isValid;
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', searchItems);
    }

    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });

    // Dynamic add buttons
    const addButtons = document.querySelectorAll('.add-field-btn');
    addButtons.forEach(button => {
        button.addEventListener('click', function() {
            const formId = this.getAttribute('data-form');
            addExtraField(formId);
        });
    });
});
