// Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    initEnquiryModal();
    initSuccessModal();

    
    // Auto-open enquiry modal after 3 seconds
    setTimeout(() => {
        openEnquiryModal("Book Now");
    }, 3000);
});







function openEnquiryModal(packageName) {
     const modal = document.getElementById('enquiryModal');
        // Set package name in hidden field and destination field
        document.getElementById('packageName').value = packageName;
        document.getElementById('destination').value = packageName;
        
        // Update modal title
        const modalTitle = modal.querySelector('.modal-header h2');
        modalTitle.textContent = `Enquiry for ${packageName}`;
        
        // Show modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Animate modal
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        // Focus on first input
        setTimeout(() => {
            document.getElementById('enquiryName').focus();
        }, 300);
    }





function initEnquiryModal() {
    const modal = document.getElementById('enquiryModal');
    const successModal = document.getElementById('successModal');
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = document.getElementById('cancelEnquiry');
    const form = document.getElementById('enquiryForm');
    const enquireButtons = document.querySelectorAll('.enquire-btn');
    const heroEnquireButtons = document.querySelectorAll('.heroInquiry');
    
    // Open modal when enquire button is clicked
    enquireButtons.forEach(button => {
        button.addEventListener('click', function() {
            const packageName = this.getAttribute('data-package');
            openEnquiryModal(packageName);
        });
    });

    // Open modal when enquire button is clicked
    heroEnquireButtons.forEach(button => {
        button.addEventListener('click', function() {
            openEnquiryModal("Book Now");
        });
    });
    
    // Close modal events
    closeBtn.addEventListener('click', closeEnquiryModal);
    cancelBtn.addEventListener('click', closeEnquiryModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeEnquiryModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeEnquiryModal();
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleEnquirySubmission();
    });
    
    
    
    function closeEnquiryModal() {
        modal.classList.remove('active');
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
            form.reset();
            clearFormValidation();
        }, 300);
    }
    
    function handleEnquirySubmission() {
        // Get form data
        const formData = new FormData(form);
        const data = {
            package: formData.get('package'),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            destination: formData.get('destination'),
            travelDate: formData.get('travelDate'),
            travelers: formData.get('travelers'),
            message: formData.get('message')
        };
        
        // Validate form
        if (validateEnquiryForm(data)) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.classList.add('loading');
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            
            // Simulate submission (replace with actual submission logic)
            setTimeout(() => {
                // Close enquiry modal
                closeEnquiryModal();
                
                // Show success modal
                showSuccessModal();
                
                // Reset button state
                submitBtn.classList.remove('loading');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Optional: Send email (using mailto as fallback)
                const emailSubject = `Travel Enquiry for ${data.package}`;
                const emailBody = generateEnquiryEmail(data);
                // Uncomment the line below to open default email client
                // sendEmail('cyberlyadnan@gmail.com', emailSubject, emailBody);
                
            }, 2000);
        }
    }
}

function validateEnquiryForm(data) {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.modal .form-group').forEach(group => {
        group.classList.remove('error', 'success');
        const errorMsg = group.querySelector('.form-error');
        if (errorMsg) errorMsg.remove();
    });
    
    // Validate name
    if (!data.name || data.name.trim().length < 2) {
        showModalFieldError('enquiryName', 'Please enter your full name');
        isValid = false;
    } else {
        showModalFieldSuccess('enquiryName');
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showModalFieldError('enquiryEmail', 'Please enter a valid email address');
        isValid = false;
    } else {
        showModalFieldSuccess('enquiryEmail');
    }
    
    // Validate phone
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!data.phone || data.phone.trim().length < 10) {
        showModalFieldError('enquiryPhone', 'Please enter a valid phone number');
        isValid = false;
    } else {
        showModalFieldSuccess('enquiryPhone');
    }
    
    // Travel date validation (optional but check if it's in the future)
    if (data.travelDate) {
        const selectedDate = new Date(data.travelDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showModalFieldError('travelDate', 'Travel date should be in the future');
            isValid = false;
        } else {
            showModalFieldSuccess('travelDate');
        }
    }
    
    return isValid;
}

function showModalFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    errorElement.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    
    formGroup.appendChild(errorElement);
}

function showModalFieldSuccess(fieldName) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.add('success');
}

function clearFormValidation() {
    document.querySelectorAll('.modal .form-group').forEach(group => {
        group.classList.remove('error', 'success');
        const errorMsg = group.querySelector('.form-error');
        if (errorMsg) errorMsg.remove();
    });
}

function initSuccessModal() {
    const successModal = document.getElementById('successModal');
    const closeSuccessBtn = document.getElementById('closeSuccess');
    
    closeSuccessBtn.addEventListener('click', closeSuccessModal);
    
    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successModal.classList.contains('active')) {
            closeSuccessModal();
        }
    });
    
    function closeSuccessModal() {
        successModal.classList.remove('active');
        
        setTimeout(() => {
            successModal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }
}

function showSuccessModal() {
    const successModal = document.getElementById('successModal');
    
    successModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        successModal.classList.add('active');
    }, 10);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (successModal.classList.contains('active')) {
            successModal.querySelector('#closeSuccess').click();
        }
    }, 5000);
}

// Email integration functions (can be replaced with actual email service)
function generateEnquiryEmail(data) {
    return `
Dear Wanderlust Travel Team,

I would like to enquire about the following travel package:

Package Details:
- Package Name: ${data.package}
- Preferred Destination: ${data.destination}
- Travel Date: ${data.travelDate || 'Flexible'}
- Number of Travelers: ${data.travelers}

Personal Information:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone}

Additional Message:
${data.message || 'No additional requirements'}

Please provide me with detailed information about this package including pricing, itinerary, and availability.

Looking forward to hearing from you soon.

Best regards,
${data.name}
    `.trim();
}

// Function to send email (using mailto as fallback)
function sendEmail(to, subject, body) {
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
}

// Alternative: Integration with EmailJS (uncomment and configure if using EmailJS)
/*
function sendEmailWithEmailJS(data) {
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        package_name: data.package,
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        destination: data.destination,
        travel_date: data.travelDate,
        travelers: data.travelers,
        message: data.message
    })
    .then(function(response) {
        console.log('Email sent successfully:', response);
        showSuccessModal();
    })
    .catch(function(error) {
        console.error('Email sending failed:', error);
        alert('Sorry, there was an error sending your enquiry. Please try again or contact us directly.');
    });
}
*/