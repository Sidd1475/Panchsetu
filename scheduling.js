// Scheduling Page JavaScript

class SchedulingSystem {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = null;
        this.selectedTime = null;
        this.availableSlots = this.generateAvailableSlots();
        this.bookedSlots = this.getBookedSlots();
        
        this.init();
    }

    init() {
        this.renderCalendar();
        this.bindEvents();
        this.updateTimeSlots();
    }

    // Generate available time slots for each day
    generateAvailableSlots() {
        const slots = {};
        const startHour = 8;
        const endHour = 18;
        const slotDuration = 60; // minutes
        
        for (let hour = startHour; hour < endHour; hour++) {
            const timeString = `${hour.toString().padStart(2, '0')}:00`;
            const nextHour = hour + 1;
            const nextTimeString = `${nextHour.toString().padStart(2, '0')}:00`;
            
            // Add to multiple dates for demo
            for (let i = 0; i < 30; i++) {
                const date = new Date();
                date.setDate(date.getDate() + i);
                const dateKey = this.formatDateKey(date);
                
                if (!slots[dateKey]) {
                    slots[dateKey] = [];
                }
                
                // Randomly make some slots unavailable
                if (Math.random() > 0.3) {
                    slots[dateKey].push({
                        time: timeString,
                        endTime: nextTimeString,
                        available: true
                    });
                }
            }
        }
        
        return slots;
    }

    // Get booked slots (simulated data)
    getBookedSlots() {
        const booked = {};
        const today = new Date();
        
        // Simulate some booked slots
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() + i);
            const dateKey = this.formatDateKey(date);
            
            booked[dateKey] = [
                '09:00', '10:00', '14:00', '16:00'
            ];
        }
        
        return booked;
    }

    // Format date as key (YYYY-MM-DD)
    formatDateKey(date) {
        return date.toISOString().split('T')[0];
    }

    // Format date for display
    formatDateDisplay(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Render calendar
    renderCalendar() {
        const calendarGrid = document.getElementById('calendarGrid');
        const currentMonth = document.getElementById('currentMonth');
        
        // Update month display
        currentMonth.textContent = this.currentDate.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        });

        // Clear previous calendar
        calendarGrid.innerHTML = '';

        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'day-header';
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });

        // Get first day of month and number of days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day other-month';
            calendarGrid.appendChild(emptyDay);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            const currentDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
            const dateKey = this.formatDateKey(currentDay);
            
            // Check if it's today
            const today = new Date();
            if (this.formatDateKey(currentDay) === this.formatDateKey(today)) {
                dayElement.classList.add('today');
            }
            
            // Check if it's in the past
            if (currentDay < today) {
                dayElement.classList.add('unavailable');
            } else {
                dayElement.classList.add('available');
                
                // Check if there are appointments on this day
                if (this.bookedSlots[dateKey] && this.bookedSlots[dateKey].length > 0) {
                    dayElement.classList.add('has-appointments');
                }
                
                // Add click event
                dayElement.addEventListener('click', () => {
                    this.selectDate(currentDay, dayElement);
                });
            }
            
            calendarGrid.appendChild(dayElement);
        }
    }

    // Select a date
    selectDate(date, element) {
        // Remove previous selection
        document.querySelectorAll('.calendar-day.selected').forEach(day => {
            day.classList.remove('selected');
        });
        
        // Add selection to clicked day
        element.classList.add('selected');
        
        this.selectedDate = date;
        this.selectedTime = null;
        
        // Update time slots
        this.updateTimeSlots();
        
        // Update selected slot display
        this.updateSelectedSlotDisplay();
        
        // Enable/disable book button
        this.updateBookButton();
    }

    // Update time slots based on selected date
    updateTimeSlots() {
        const slotsGrid = document.getElementById('slotsGrid');
        slotsGrid.innerHTML = '';
        
        if (!this.selectedDate) {
            slotsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">Please select a date first</p>';
            return;
        }
        
        const dateKey = this.formatDateKey(this.selectedDate);
        const availableSlots = this.availableSlots[dateKey] || [];
        const bookedSlots = this.bookedSlots[dateKey] || [];
        
        if (availableSlots.length === 0) {
            slotsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No available slots for this date</p>';
            return;
        }
        
        availableSlots.forEach(slot => {
            const slotElement = document.createElement('div');
            slotElement.className = 'time-slot';
            slotElement.textContent = slot.time;
            
            // Check if slot is booked
            if (bookedSlots.includes(slot.time)) {
                slotElement.classList.add('unavailable');
            } else {
                slotElement.addEventListener('click', () => {
                    this.selectTimeSlot(slot.time, slotElement);
                });
            }
            
            slotsGrid.appendChild(slotElement);
        });
    }

    // Select a time slot
    selectTimeSlot(time, element) {
        // Remove previous selection
        document.querySelectorAll('.time-slot.selected').forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Add selection to clicked slot
        element.classList.add('selected');
        
        this.selectedTime = time;
        
        // Update selected slot display
        this.updateSelectedSlotDisplay();
        
        // Enable/disable book button
        this.updateBookButton();
    }

    // Update selected slot display
    updateSelectedSlotDisplay() {
        const slotInfo = document.getElementById('slotInfo');
        
        if (this.selectedDate && this.selectedTime) {
            slotInfo.innerHTML = `
                <div class="confirmation-item">
                    <span class="confirmation-label">Date:</span>
                    <span class="confirmation-value">${this.formatDateDisplay(this.selectedDate)}</span>
                </div>
                <div class="confirmation-item">
                    <span class="confirmation-label">Time:</span>
                    <span class="confirmation-value">${this.selectedTime}</span>
                </div>
            `;
            slotInfo.classList.add('selected');
        } else {
            slotInfo.innerHTML = '<p>Please select a date and time</p>';
            slotInfo.classList.remove('selected');
        }
    }

    // Update book button state
    updateBookButton() {
        const bookBtn = document.getElementById('bookBtn');
        const isFormValid = this.isFormValid();
        
        if (this.selectedDate && this.selectedTime && isFormValid) {
            bookBtn.disabled = false;
        } else {
            bookBtn.disabled = true;
        }
    }

    // Check if form is valid
    isFormValid() {
        const requiredFields = ['patientName', 'patientEmail', 'patientPhone', 'therapyType', 'sessionDuration'];
        
        return requiredFields.every(fieldId => {
            const field = document.getElementById(fieldId);
            return field && field.value.trim() !== '';
        });
    }

    // Bind events
    bindEvents() {
        // Calendar navigation
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        });
        
        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        });
        
        // Form validation
        const form = document.getElementById('bookingForm');
        const formFields = form.querySelectorAll('input, select, textarea');
        
        formFields.forEach(field => {
            field.addEventListener('input', () => {
                this.updateBookButton();
            });
        });
        
        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleBooking();
        });
        
        // Modal events
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.getElementById('cancelBooking').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.getElementById('confirmBooking').addEventListener('click', () => {
            this.confirmBooking();
        });
        
        // Close modal when clicking outside
        document.getElementById('bookingModal').addEventListener('click', (e) => {
            if (e.target.id === 'bookingModal') {
                this.closeModal();
            }
        });
    }

    // Handle booking form submission
    handleBooking() {
        if (!this.selectedDate || !this.selectedTime) {
            alert('Please select a date and time for your appointment.');
            return;
        }
        
        const formData = new FormData(document.getElementById('bookingForm'));
        const bookingData = {
            date: this.formatDateDisplay(this.selectedDate),
            time: this.selectedTime,
            patientName: formData.get('patientName'),
            patientEmail: formData.get('patientEmail'),
            patientPhone: formData.get('patientPhone'),
            therapyType: formData.get('therapyType'),
            therapist: formData.get('therapist'),
            sessionDuration: formData.get('sessionDuration'),
            specialInstructions: formData.get('specialInstructions')
        };
        
        this.showBookingConfirmation(bookingData);
    }

    // Show booking confirmation modal
    showBookingConfirmation(bookingData) {
        const modal = document.getElementById('bookingModal');
        const confirmationDetails = document.getElementById('confirmationDetails');
        
        confirmationDetails.innerHTML = `
            <div class="confirmation-item">
                <span class="confirmation-label">Patient Name:</span>
                <span class="confirmation-value">${bookingData.patientName}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Email:</span>
                <span class="confirmation-value">${bookingData.patientEmail}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Phone:</span>
                <span class="confirmation-value">${bookingData.patientPhone}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Date:</span>
                <span class="confirmation-value">${bookingData.date}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Time:</span>
                <span class="confirmation-value">${bookingData.time}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Therapy:</span>
                <span class="confirmation-value">${this.getTherapyDisplayName(bookingData.therapyType)}</span>
            </div>
            <div class="confirmation-item">
                <span class="confirmation-label">Duration:</span>
                <span class="confirmation-value">${bookingData.sessionDuration} minutes</span>
            </div>
            ${bookingData.therapist ? `
            <div class="confirmation-item">
                <span class="confirmation-label">Therapist:</span>
                <span class="confirmation-value">${this.getTherapistDisplayName(bookingData.therapist)}</span>
            </div>
            ` : ''}
            ${bookingData.specialInstructions ? `
            <div class="confirmation-item">
                <span class="confirmation-label">Special Instructions:</span>
                <span class="confirmation-value">${bookingData.specialInstructions}</span>
            </div>
            ` : ''}
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Get therapy display name
    getTherapyDisplayName(therapyType) {
        const therapyNames = {
            'abhyanga': 'Abhyanga (Oil Massage)',
            'shirodhara': 'Shirodhara',
            'panchakarma': 'Panchakarma Detox',
            'basti': 'Basti Therapy',
            'virechana': 'Virechana',
            'vamana': 'Vamana',
            'nasya': 'Nasya',
            'rakta-mokshana': 'Rakta Mokshana'
        };
        return therapyNames[therapyType] || therapyType;
    }

    // Get therapist display name
    getTherapistDisplayName(therapistId) {
        const therapistNames = {
            'dr-sharma': 'Dr. Rajesh Sharma',
            'dr-patel': 'Dr. Priya Patel',
            'therapist-kumar': 'Therapist Anil Kumar',
            'therapist-singh': 'Therapist Meera Singh'
        };
        return therapistNames[therapistId] || therapistId;
    }

    // Close modal
    closeModal() {
        const modal = document.getElementById('bookingModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Confirm booking
    confirmBooking() {
        // Simulate booking confirmation
        const confirmBtn = document.getElementById('confirmBooking');
        const originalText = confirmBtn.textContent;
        
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        confirmBtn.disabled = true;
        
        // Add loading animation
        confirmBtn.style.background = 'linear-gradient(135deg, #666, #555)';
        
        setTimeout(() => {
            this.closeModal();
            
            // Show enhanced success message
            this.showBookingSuccess();
            
            // Reset form
            document.getElementById('bookingForm').reset();
            this.selectedDate = null;
            this.selectedTime = null;
            
            // Reset calendar and time slots
            document.querySelectorAll('.calendar-day.selected').forEach(day => {
                day.classList.remove('selected');
            });
            document.querySelectorAll('.time-slot.selected').forEach(slot => {
                slot.classList.remove('selected');
            });
            
            this.updateTimeSlots();
            this.updateSelectedSlotDisplay();
            this.updateBookButton();
            
            // Reset button
            confirmBtn.innerHTML = originalText;
            confirmBtn.disabled = false;
            confirmBtn.style.background = '';
            
        }, 2000);
    }

    // Show booking success message
    showBookingSuccess() {
        const successModal = document.createElement('div');
        successModal.className = 'modal';
        successModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <div class="success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3>Booking Confirmed!</h3>
                </div>
                <div class="modal-body">
                    <p>Your appointment has been successfully booked!</p>
                    <div class="success-details">
                        <div class="detail-item">
                            <i class="fas fa-calendar"></i>
                            <span>You will receive a confirmation email shortly</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-bell"></i>
                            <span>Reminder notifications will be sent 24 hours before</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-phone"></i>
                            <span>Contact us if you need to reschedule</span>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-primary" onclick="this.closest('.modal').remove(); document.body.style.overflow = 'auto';">
                            <i class="fas fa-calendar-alt"></i>
                            View Dashboard
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add success modal styles
        const style = document.createElement('style');
        style.textContent = `
            .success-icon {
                font-size: 4rem;
                color: #4a7c59;
                margin-bottom: 1rem;
                animation: bounce 0.6s ease;
            }
            .success-details {
                margin: 1.5rem 0;
                text-align: left;
            }
            .detail-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin: 1rem 0;
                padding: 0.5rem;
                background: #f8f9fa;
                border-radius: 10px;
            }
            .detail-item i {
                color: #4a7c59;
                width: 20px;
            }
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% {
                    transform: translateY(0);
                }
                40% {
                    transform: translateY(-10px);
                }
                60% {
                    transform: translateY(-5px);
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(successModal);
        document.body.style.overflow = 'hidden';
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            if (successModal.parentNode) {
                successModal.remove();
                document.body.style.overflow = 'auto';
            }
        }, 5000);
    }
}

// Initialize scheduling system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SchedulingSystem();
});

// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to therapy cards
document.querySelectorAll('.therapy-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, index * 100);
});

// Add hover effects to therapy cards
document.querySelectorAll('.therapy-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});
