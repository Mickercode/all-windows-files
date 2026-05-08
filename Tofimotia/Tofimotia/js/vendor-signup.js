// Store form data across steps (persisted in sessionStorage)
let formData = JSON.parse(sessionStorage.getItem('vendorSignupData') || '{"business":{},"contact":{},"payment":{},"work":{}}');

function saveToSession() {
    sessionStorage.setItem('vendorSignupData', JSON.stringify(formData));
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('vendor-signup-form');
    const nextButton = document.getElementById('next-step');
    const createAccountButton = document.getElementById('create-account');

    setupFileInputs();

    // Determine current step from URL
    const path = window.location.pathname.split('/').pop();
    let currentStep = '1';
    if (path.includes('vendor-signup-2')) currentStep = '2';
    else if (path.includes('vendor-signup-3')) currentStep = '3';
    else if (path.includes('vendor-signup-4')) currentStep = '4';

    // Handle next button clicks (steps 1-3)
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                saveFormData(currentStep);
                saveToSession();
                navigateToNextStep(currentStep);
            }
        });
    }

    // Handle final form submission (step 3 or 4)
    if (createAccountButton) {
        createAccountButton.addEventListener('click', async function(e) {
            e.preventDefault();
            saveFormData(currentStep);
            saveToSession();
            await submitForm();
        });
    }

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            saveFormData(currentStep);
            saveToSession();
            if (currentStep === '3' || currentStep === '4') {
                await submitForm();
            }
        });
    }

    // Pre-fill fields from saved data
    prefillForm(currentStep);

    // Add input validation styling
    if (form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value) {
                    this.classList.add('valid');
                    this.classList.remove('invalid');
                } else {
                    this.classList.add('invalid');
                    this.classList.remove('valid');
                }
            });
        });
    }
});

function prefillForm(step) {
    const data = step === '1' ? formData.business :
                 step === '2' ? formData.contact :
                 step === '3' ? formData.payment :
                 formData.work;

    Object.keys(data).forEach(key => {
        const el = document.querySelector(`[name="${key}"]`) || document.getElementById(key);
        if (el && typeof data[key] === 'string') {
            el.value = data[key];
        }
    });
}

function setupFileInputs() {
    const profileInput = document.getElementById('profile-image');
    if (profileInput) {
        profileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const placeholder = profileInput.nextElementSibling;
                    placeholder.style.backgroundImage = `url(${e.target.result})`;
                    placeholder.style.backgroundSize = 'cover';
                    placeholder.innerHTML = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    const portfolioInput = document.getElementById('portfolio');
    if (portfolioInput) {
        const dropZone = portfolioInput.closest('.file-upload-container');
        if (dropZone) {
            dropZone.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.classList.add('drag-over');
            });
            dropZone.addEventListener('dragleave', function() {
                this.classList.remove('drag-over');
            });
            dropZone.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('drag-over');
                portfolioInput.files = e.dataTransfer.files;
                updateFileList(e.dataTransfer.files);
            });
            portfolioInput.addEventListener('change', function() {
                updateFileList(this.files);
            });
        }
    }
}

function updateFileList(files) {
    const placeholder = document.querySelector('.upload-placeholder');
    if (placeholder && files.length > 0) {
        let fileList = '<div class="file-list">';
        for (let i = 0; i < files.length; i++) {
            fileList += `<div class="file-item"><i class="fas fa-file"></i><span>${files[i].name}</span></div>`;
        }
        fileList += '</div>';
        placeholder.innerHTML = fileList;
    }
}

function saveFormData(step) {
    const formEl = document.querySelector('form');
    if (!formEl) return;
    const elements = formEl.querySelectorAll('input, select, textarea');
    const target = step === '1' ? 'business' : step === '2' ? 'contact' : step === '3' ? 'payment' : 'work';

    elements.forEach(element => {
        if (element.type === 'file' || element.type === 'checkbox') return;
        if (element.name) formData[target][element.name] = element.value;
        else if (element.id) formData[target][element.id] = element.value;
    });
}

function validateStep(step) {
    const form = document.querySelector('form');
    if (!form) return true;
    const requiredElements = form.querySelectorAll('[required]');
    let isValid = true;

    requiredElements.forEach(element => {
        if (!element.value) {
            isValid = false;
            element.classList.add('error');
            let errorMessage = element.nextElementSibling;
            if (!errorMessage || !errorMessage.classList.contains('error-message')) {
                errorMessage = document.createElement('div');
                errorMessage.classList.add('error-message');
                errorMessage.textContent = 'This field is required';
                element.parentNode.insertBefore(errorMessage, element.nextSibling);
            }
        } else {
            element.classList.remove('error');
            const errorMessage = element.nextElementSibling;
            if (errorMessage && errorMessage.classList.contains('error-message')) {
                errorMessage.remove();
            }
        }
    });

    return isValid;
}

function navigateToNextStep(currentStep) {
    const nextStep = parseInt(currentStep) + 1;
    if (nextStep === 2) window.location.href = 'vendor-signup-2.html';
    else if (nextStep === 3) window.location.href = 'vendor-signup-3.html';
    else if (nextStep === 4) window.location.href = 'vendor-signup-4.html';
}

async function submitForm() {
    const btn = document.querySelector('button[type="submit"], #create-account');
    if (btn) {
        btn.textContent = 'Creating Account...';
        btn.disabled = true;
    }

    try {
        // Step 1: Register the vendor account
        const regBody = {
            email: formData.contact.email || formData.contact['email'],
            password: formData.contact.password || formData.contact['password'],
            firstName: formData.contact['first-name'] || formData.contact.firstName || '',
            lastName: formData.contact['last-name'] || formData.contact.lastName || '',
            phone: formData.contact.phone || formData.contact['phone'] || '',
            role: 'VENDOR',
        };

        const regRes = await fetch('http://localhost:8080/api/v1/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(regBody),
        });

        const regData = await regRes.json();
        if (!regRes.ok) throw new Error(regData.message || 'Registration failed');

        localStorage.setItem('tofimotia_token', regData.data.token);
        localStorage.setItem('tofimotia_user', JSON.stringify(regData.data.user));

        // Step 2: Create vendor info (business details)
        const token = regData.data.token;
        const vendorBody = {
            businessName: formData.business['business-name'] || formData.business.businessName || '',
            taxInfo: null,
            bankDetails: {
                bankName: formData.payment['bank-name'] || formData.payment.bankName || '',
                accountNumber: formData.payment['account-number'] || formData.payment.accountNumber || '',
                paymentMethod: formData.payment['payment-method'] || '',
            },
            documents: null,
        };

        await fetch('http://localhost:8080/api/v1/vendor/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(vendorBody),
        });

        // Step 3: Create initial venue if business info provided
        const venueName = formData.business['business-name'] || formData.business.businessName;
        const venueLocation = formData.business.location || '';
        const venueDescription = formData.business.description || '';
        const venueCategory = formData.business.category || '';

        if (venueName && venueLocation) {
            await fetch('http://localhost:8080/api/v1/venues', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({
                    name: venueName,
                    description: venueDescription,
                    location: venueLocation,
                    capacity: 100,
                    pricePerHour: 50000,
                    amenities: venueCategory ? [venueCategory] : [],
                    images: [],
                }),
            });
        }

        // Clear session data
        sessionStorage.removeItem('vendorSignupData');

        // Redirect to success
        window.location.href = 'success.html';
    } catch (err) {
        if (btn) {
            btn.textContent = 'Try Again';
            btn.disabled = false;
        }
        alert(err.message);
    }
}

// Add social media link field
const addLinkButton = document.getElementById('add-link');
if (addLinkButton) {
    addLinkButton.addEventListener('click', function() {
        const container = document.querySelector('.social-links-container');
        const newLinkField = document.createElement('div');
        newLinkField.className = 'input-with-icon';
        newLinkField.innerHTML = `
            <i class="fas fa-link"></i>
            <input type="text" name="social-links[]" placeholder="Add another link">
            <button type="button" class="remove-link" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.insertBefore(newLinkField, addLinkButton);
    });
}
