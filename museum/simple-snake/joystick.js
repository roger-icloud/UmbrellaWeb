class JoystickController {
    constructor() {
        this.movementVector = { x: 0, y: 0 };
        this.isActive = false;
        this.joystickPosition = { x: 60, y: 60 };
        
        this.joystickRadius = 60;
        this.knobRadius = 25;
        this.maxDistance = 40;
        
        this.element = null;
        this.knobElement = null;
    }
    
    init(elementId) {
        this.element = document.getElementById(elementId);
        this.knobElement = this.element.querySelector('.joystick-knob');
        
        if (!this.element || !this.knobElement) {
            console.error('Joystick elements not found');
            return;
        }
        
        this.setupTouchEvents();
        this.setupMouseEvents();
    }
    
    setupTouchEvents() {
        this.element.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleTouch(e.touches[0]);
        });
        
        this.element.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.handleDrag(e.touches[0]);
        });
        
        this.element.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.endTouch();
        });
        
        this.element.addEventListener('touchcancel', (e) => {
            e.preventDefault();
            this.endTouch();
        });
    }
    
    setupMouseEvents() {
        this.element.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.handleTouch(e);
        });
        
        document.addEventListener('mousemove', (e) => {
            if (this.isActive) {
                e.preventDefault();
                this.handleDrag(e);
            }
        });
        
        document.addEventListener('mouseup', (e) => {
            if (this.isActive) {
                e.preventDefault();
                this.endTouch();
            }
        });
    }
    
    handleTouch(event) {
        const rect = this.element.getBoundingClientRect();
        const center = {
            x: rect.width / 2,
            y: rect.height / 2
        };
        
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const distance = Math.hypot(x - center.x, y - center.y);
        
        if (distance <= this.joystickRadius) {
            this.isActive = true;
            this.joystickPosition = { x, y };
            
            const deltaX = (x - center.x) / this.maxDistance;
            const deltaY = (y - center.y) / this.maxDistance;
            
            const magnitude = Math.hypot(deltaX, deltaY);
            const clampedMagnitude = Math.min(magnitude, 1.0);
            
            if (magnitude > 0) {
                this.movementVector = {
                    x: (deltaX / magnitude) * clampedMagnitude,
                    y: (deltaY / magnitude) * clampedMagnitude
                };
            } else {
                this.movementVector = { x: 0, y: 0 };
            }
            
            this.updateKnobPosition();
        }
    }
    
    handleDrag(event) {
        const rect = this.element.getBoundingClientRect();
        const center = {
            x: rect.width / 2,
            y: rect.height / 2
        };
        
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const deltaX = x - center.x;
        const deltaY = y - center.y;
        const distance = Math.hypot(deltaX, deltaY);
        
        this.isActive = true;
        
        if (distance <= this.maxDistance) {
            this.joystickPosition = { x, y };
        } else {
            const angle = Math.atan2(deltaY, deltaX);
            this.joystickPosition = {
                x: center.x + Math.cos(angle) * this.maxDistance,
                y: center.y + Math.sin(angle) * this.maxDistance
            };
        }
        
        const normalizedX = deltaX / this.maxDistance;
        const normalizedY = deltaY / this.maxDistance;
        const magnitude = Math.hypot(normalizedX, normalizedY);
        const clampedMagnitude = Math.min(magnitude, 1.0);
        
        const maxSpeed = 0.6;
        const speedMultiplier = clampedMagnitude * maxSpeed;
        
        if (magnitude > 0) {
            this.movementVector = {
                x: (normalizedX / magnitude) * speedMultiplier,
                y: (normalizedY / magnitude) * speedMultiplier
            };
        } else {
            this.movementVector = { x: 0, y: 0 };
        }
        
        this.updateKnobPosition();
    }
    
    endTouch() {
        this.movementVector = { x: 0, y: 0 };
        this.isActive = false;
        this.joystickPosition = { x: 60, y: 60 };
        this.updateKnobPosition();
    }
    
    updateKnobPosition() {
        if (!this.knobElement) return;
        
        const offsetX = this.isActive ? this.joystickPosition.x - 60 : 0;
        const offsetY = this.isActive ? this.joystickPosition.y - 60 : 0;
        
        this.knobElement.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
    }
}
