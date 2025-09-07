


// menu icon
// make it have transition when it open
document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.querySelector(".menu-icon");
  const navMenuWrapper = document.querySelector(".ul-container");

  if (menuIcon && navMenuWrapper) {
    menuIcon.addEventListener("click", () => {
      navMenuWrapper.classList.toggle("active");
    });
  }
});


// Enhanced JavaScript with form validation
(function() {
    'use strict';
    
    // Validation patterns
    const patterns = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\d{7,15}$/, // only digits, length between 7 and 15
        name: /^[a-zA-Z\u0600-\u06FF\s]{2,}$/
      };

    // Utility functions
    function showMessage(containerId, message, type = 'success') {
        const container = document.getElementById(containerId);
            if (!container) return;
            
            container.className = `form-messages ${type}`;
            container.textContent = message;
            container.style.display = 'block';
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                container.style.display = 'none';
            }, 5000);
        }
    
    function showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + '-error');
        
        if (field) field.classList.add('error');
        if (errorElement) errorElement.textContent = message;
    }
    
    function clearFieldError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + '-error');
        
        if (field) field.classList.remove('error');
        if (errorElement) errorElement.textContent = '';
    }
    
    // Validation functions
    function validateEmail(email) {
        return patterns.email.test(email.trim());
    }
    
    function validatePhone(phone) {
        return patterns.phone.test(phone.replace(/\s/g, ''));
      }
    
    function validateName(name) {
        return patterns.name.test(name.trim());
    }
    
    function validateRequired(value) {
        return value.trim().length > 0;
    }
    
    // Form validation functions
    function validateContactForm() {
        let isValid = true;
        const fields = [
            'first-name', 'last-name', 'email', 'nationality', 
            'mobile-number', 'major', 'address', 'salary', 
            'qualification', 'work-experience'
        ];
        
        fields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            const value = field.value.trim();
            
            if (!validateRequired(value)) {
                showFieldError(fieldId, 'هذا الحقل مطلوب');
                isValid = false;
            } else {
                // Specific validations
                if (fieldId === 'email' && !validateEmail(value)) {
                    showFieldError(fieldId, 'يرجى إدخال بريد إلكتروني صحيح');
                    isValid = false;
                } else if (fieldId === 'mobile-number' && !validatePhone(value)) {
                    showFieldError(fieldId, 'يرجى إدخال رقم جوال صحيح');
                    isValid = false;
                } else if ((fieldId === 'first-name' || fieldId === 'last-name') && !validateName(value)) {
                    showFieldError(fieldId, 'يرجى إدخال اسم صحيح');
                    isValid = false;
                } else if (fieldId === 'work-experience' && value.length < 10) {
                    showFieldError(fieldId, 'الخبرة العملية يجب أن تكون أكثر من 10 أحرف');
                    isValid = false;
                } else {
                    clearFieldError(fieldId);
                }
            }
        });
        
        return isValid;
    }
    
    function validateCustomerForm() {
        let isValid = true;
        
        // Validate name
        const name = document.getElementById('customer-name').value.trim();
        if (!validateRequired(name)) {
            showFieldError('customer-name', 'الاسم مطلوب');
            isValid = false;
        } else if (!validateName(name)) {
            showFieldError('customer-name', 'يرجى إدخال اسم صحيح');
            isValid = false;
        } else {
            clearFieldError('customer-name');
        }
        
        // Validate mobile
        const mobile = document.getElementById('customer-mobile').value.trim();
        if (!validateRequired(mobile)) {
            showFieldError('customer-mobile', 'رقم الهاتف مطلوب');
            isValid = false;
        } else if (!validatePhone(mobile)) {
            showFieldError('customer-mobile', 'يرجى إدخال رقم جوال صحيح');
            isValid = false;
        } else {
            clearFieldError('customer-mobile');
        }
        
        // Validate email
        const email = document.getElementById('customer-email').value.trim();
        if (!validateRequired(email)) {
            showFieldError('customer-email', 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!validateEmail(email)) {
            showFieldError('customer-email', 'يرجى إدخال بريد إلكتروني صحيح');
            isValid = false;
        } else {
            clearFieldError('customer-email');
        }
        
        // Validate message
        const message = document.getElementById('customer-message').value.trim();
        if (!validateRequired(message)) {
            showFieldError('customer-message', 'الرسالة مطلوبة');
            isValid = false;
        } else if (message.length < 10) {
            showFieldError('customer-message', 'الرسالة يجب أن تكون أكثر من 10 أحرف');
            isValid = false;
        } else {
            clearFieldError('customer-message');
        }
        
        return isValid;
    }
    
    function validateSubscriberForm() {
        let isValid = true;
        
        const email = document.getElementById('subscribe').value.trim();
        if (!validateRequired(email)) {
            showFieldError('subscribe', 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!validateEmail(email)) {
            showFieldError('subscribe', 'يرجى إدخال بريد إلكتروني صحيح');
            isValid = false;
        } else {
            clearFieldError('subscribe');
        }
        
        return isValid;
    }
    
    // Form submission functions
    function handleContactFormSubmit(e) {
            e.preventDefault();
            
        if (!validateContactForm()) {
            showMessage('contact-form-messages', 'يرجى تصحيح الأخطاء أدناه', 'error');
                return;
            }
            
        const submitBtn = e.target.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'جاري الإرسال...';
        
        setTimeout(() => {
            showMessage('contact-form-messages', 'تم إرسال طلب التوظيف بنجاح! سنتواصل معك قريباً.', 'success');
            e.target.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
    }
    
    function handleCustomerFormSubmit(e) {
        e.preventDefault();
        
        if (!validateCustomerForm()) {
            showMessage('customer-form-messages', 'يرجى تصحيح الأخطاء أدناه', 'error');
            return;
        }
        
        const submitBtn = e.target.querySelector('input[type="submit"]');
        const originalText = submitBtn.value;
        
        submitBtn.disabled = true;
        submitBtn.value = 'جاري الإرسال...';
        
            setTimeout(() => {
            showMessage('customer-form-messages', 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
            e.target.reset();
            submitBtn.disabled = false;
            submitBtn.value = originalText;
        }, 1500);
    }
    
    function handleSubscriberFormSubmit(e) {
        e.preventDefault();
        
        if (!validateSubscriberForm()) {
            showMessage('subscriber-form-messages', 'يرجى تصحيح الأخطاء أدناه', 'error');
            return;
        }
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i>';
        
        setTimeout(() => {
            showMessage('subscriber-form-messages', 'تم التسجيل بنجاح! سنرسل لك أحدث العروض والمشاريع.', 'success');
            e.target.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1000);
    }
    
    // Smooth scroll function
    function initSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    
                const targetId = this.getAttribute('href').substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const headerOffset = 80;
                        const elementPosition = targetElement.offsetTop;
                        const offsetPosition = elementPosition - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                        
                        targetElement.focus();
                    }
                });
            });
    }
    
    // Lazy loading function
    function initLazyLoading() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                img.src = img.src || img.dataset.src;
            });
                return;
            }
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });
            
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                imageObserver.observe(img);
            });
        }
        
    // Real-time validation
    function initRealTimeValidation() {
        // Contact form fields
        const contactFields = [
            'first-name', 'last-name', 'email', 'nationality', 
            'mobile-number', 'major', 'address', 'salary', 
            'qualification', 'work-experience'
        ];
        
        contactFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('blur', () => {
                    const value = field.value.trim();
                    if (value) {
                        if (fieldId === 'email' && !validateEmail(value)) {
                            showFieldError(fieldId, 'يرجى إدخال بريد إلكتروني صحيح');
                        } else if (fieldId === 'mobile-number' && !validatePhone(value)) {
                            showFieldError(fieldId, 'يرجى إدخال رقم جوال صحيح');
                        } else if ((fieldId === 'first-name' || fieldId === 'last-name') && !validateName(value)) {
                            showFieldError(fieldId, 'يرجى إدخال اسم صحيح');
                        } else if (fieldId === 'work-experience' && value.length < 10) {
                            showFieldError(fieldId, 'الخبرة العملية يجب أن تكون أكثر من 10 أحرف');
                        } else {
                            clearFieldError(fieldId);
                        }
                    }
                });
                
                field.addEventListener('input', () => {
                    clearFieldError(fieldId);
                });
            }
        });
        
        // Customer form fields
        const customerFields = ['customer-name', 'customer-mobile', 'customer-email', 'customer-message'];
        customerFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('blur', () => {
                    const value = field.value.trim();
                    if (value) {
                        if (fieldId === 'customer-email' && !validateEmail(value)) {
                            showFieldError(fieldId, 'يرجى إدخال بريد إلكتروني صحيح');
                        } else if (fieldId === 'customer-mobile' && !validatePhone(value)) {
                            showFieldError(fieldId, 'يرجى إدخال رقم جوال صحيح');
                        } else if (fieldId === 'customer-name' && !validateName(value)) {
                            showFieldError(fieldId, 'يرجى إدخال اسم صحيح');
                        } else if (fieldId === 'customer-message' && value.length < 10) {
                            showFieldError(fieldId, 'الرسالة يجب أن تكون أكثر من 10 أحرف');
            } else {
                            clearFieldError(fieldId);
                        }
                    }
                });
                
                field.addEventListener('input', () => {
                    clearFieldError(fieldId);
                });
            }
        });
        
        // Subscriber form
        const subscribeField = document.getElementById('subscribe');
        if (subscribeField) {
            subscribeField.addEventListener('blur', () => {
                const value = subscribeField.value.trim();
                if (value && !validateEmail(value)) {
                    showFieldError('subscribe', 'يرجى إدخال بريد إلكتروني صحيح');
            } else {
                    clearFieldError('subscribe');
                }
            });
            
            subscribeField.addEventListener('input', () => {
                clearFieldError('subscribe');
            });
        }
    }
    
    // Project button functionality
    function initProjectButtons() {
        document.querySelectorAll('.project-button').forEach(button => {
            button.addEventListener('click', function(e) {
                const projectCard = e.target.closest('.project-card');
                const projectTitle = projectCard?.querySelector('h3')?.textContent;
                
                if (projectTitle) {
                    // Create simple modal
                    const modal = document.createElement('div');
                    modal.style.cssText = `
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
                        z-index: 1000;
                        animation: fadeIn 0.3s ease;
                    `;
        
                    modal.innerHTML = `
                        <div style="
            background: white;
            border-radius: 15px;
            max-width: 500px;
                            width: 90%;
                            padding: 2rem;
                            text-align: center;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                        ">
                            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">${projectTitle}</h3>
                            <p style="margin-bottom: 2rem;">سيتم إضافة تفاصيل المشروع هنا قريباً. يمكنك التواصل معنا للحصول على مزيد من المعلومات.</p>
                            <div style="display: flex; gap: 1rem; justify-content: center;">
                                <button onclick="this.closest('[style*=\"position: fixed\"]').remove()" style="
            background: transparent;
            color: #666;
            padding: 0.5rem 1.5rem;
            border: 1px solid #ddd;
            border-radius: 25px;
            cursor: pointer;
                                ">إغلاق</button>
                                <a href="#contact" onclick="this.closest('[style*=\"position: fixed\"]').remove()" style="
                                    background: var(--accent-gold);
                                    color: white;
                                    padding: 0.5rem 1.5rem;
                                    border-radius: 25px;
                                    text-decoration: none;
                                    font-weight: bold;
                                ">تواصل معنا</a>
                            </div>
                        </div>
                    `;
                    
                    document.body.appendChild(modal);
                    document.body.style.overflow = 'hidden';
                    
                    // Close on outside click
                    modal.addEventListener('click', function(e) {
                        if (e.target === modal) {
                            modal.remove();
                            document.body.style.overflow = '';
                        }
                    });
                    
                    // Close on escape key
                    document.addEventListener('keydown', function escHandler(e) {
                        if (e.key === 'Escape') {
                            modal.remove();
                            document.body.style.overflow = '';
                            document.removeEventListener('keydown', escHandler);
                        }
                    });
                }
            });
        });
    }
    
    // Initialize everything
    function init() {
        // Form event listeners
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactFormSubmit);
        }
        
        const customerForm = document.getElementById('customerForm');
        if (customerForm) {
            customerForm.addEventListener('submit', handleCustomerFormSubmit);
        }
        
        const subscriberForm = document.getElementById('subscriberForm');
        if (subscriberForm) {
            subscriberForm.addEventListener('submit', handleSubscriberFormSubmit);
        }
        
        // Initialize other functionality
        initSmoothScroll();
        initLazyLoading();
        initRealTimeValidation();
        initProjectButtons();
        
        console.log('🏗️ مقام - Website initialized successfully');
    }
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
})();