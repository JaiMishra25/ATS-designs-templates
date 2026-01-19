// Design 5: Elegant Rose Gold - Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Form validation
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const requiredInputs = form.querySelectorAll('input[required], select[required]');
            let isValid = true;
            
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#b76e79';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                alert('Application submitted successfully!');
            }
        });
    }

    // File upload visual feedback
    const uploadZone = document.querySelector('.upload-zone');
    if (uploadZone) {
        const fileInput = uploadZone.querySelector('input[type="file"]');
        
        uploadZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#b76e79';
            this.style.background = 'rgba(183, 110, 121, 0.04)';
        });
        
        uploadZone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
        });
        
        uploadZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
            
            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                updateFileName(e.dataTransfer.files[0].name);
            }
        });
        
        fileInput.addEventListener('change', function() {
            if (this.files.length) {
                updateFileName(this.files[0].name);
            }
        });
        
        function updateFileName(name) {
            const uploadText = uploadZone.querySelector('h4');
            if (uploadText) {
                uploadText.innerHTML = `<span class="highlight">${name}</span>`;
            }
        }
    }

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const rows = document.querySelectorAll('.data-table tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }

    // Filter functionality
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', filterTable);
    });

    function filterTable() {
        const rows = document.querySelectorAll('.data-table tbody tr');
        const programFilter = document.querySelector('.filter-select:first-of-type')?.value || 'All Programs';
        const statusFilter = document.querySelector('.filter-select:last-of-type')?.value || 'All Status';
        
        rows.forEach(row => {
            const program = row.querySelector('.course-tag')?.textContent.trim() || '';
            const status = row.querySelector('.status-badge')?.textContent.trim() || '';
            
            const programMatch = programFilter === 'All Programs' || program === programFilter;
            const statusMatch = statusFilter === 'All Status' || status === statusFilter;
            
            row.style.display = (programMatch && statusMatch) ? '' : 'none';
        });
    }

    // Status update functionality
    const updateBtn = document.querySelector('.btn-update');
    if (updateBtn) {
        updateBtn.addEventListener('click', function() {
            const select = document.querySelector('.status-update-card .form-input');
            const badge = document.querySelector('.profile-card .status-badge');
            
            if (badge && select) {
                badge.textContent = select.value;
                badge.className = 'status-badge ' + select.value.toLowerCase().replace(' ', '-');
            }
            
            // Visual feedback
            this.textContent = 'Saved!';
            this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                this.textContent = 'Save Changes';
                this.style.background = '';
            }, 2000);
        });
    }

    // Smooth hover effects for cards
    const cards = document.querySelectorAll('.stat-card, .info-section, .profile-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('primary')) {
                this.style.transform = 'translateY(-6px)';
            }
        });
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('primary')) {
                this.style.transform = '';
            }
        });
    });

    // Elegant button ripple effect
    const buttons = document.querySelectorAll('.btn-submit, .btn-export, .btn-primary, .btn-update, .btn-approve');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                width: 100px;
                height: 100px;
                left: ${x - 50}px;
                top: ${y - 50}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add CSS animation for ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
