// Design 4: Modern Enterprise Blue - Scripts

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
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Show success message
                alert('Application submitted successfully!');
            }
        });
    }

    // File upload visual feedback
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        const fileInput = uploadArea.querySelector('input[type="file"]');
        
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#3b82f6';
            this.style.background = 'rgba(59, 130, 246, 0.08)';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
        });
        
        uploadArea.addEventListener('drop', function(e) {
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
            const uploadText = uploadArea.querySelector('.upload-text h4');
            if (uploadText) {
                uploadText.innerHTML = `<span class="highlight">${name}</span>`;
            }
        }
    }

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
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
        const courseFilter = document.querySelector('.filter-select:first-of-type')?.value || 'All Courses';
        const statusFilter = document.querySelector('.filter-select:last-of-type')?.value || 'All Status';
        
        rows.forEach(row => {
            const course = row.querySelector('.course-badge')?.textContent.trim() || '';
            const status = row.querySelector('.status-badge')?.textContent.trim() || '';
            
            const courseMatch = courseFilter === 'All Courses' || course === courseFilter;
            const statusMatch = statusFilter === 'All Status' || status === statusFilter;
            
            row.style.display = (courseMatch && statusMatch) ? '' : 'none';
        });
    }

    // Status update functionality
    const saveBtn = document.querySelector('.btn-save');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const select = this.previousElementSibling;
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

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add hover animations to cards
    const cards = document.querySelectorAll('.stat-card, .info-card, .profile-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});
