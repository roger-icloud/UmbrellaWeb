class KeyboardController {
    constructor() {
        this.movementVector = { x: 0, y: 0 };
        this.isActive = false;
        this.activeKeys = new Set();
        
        this.movementSpeed = 0.6;
    }
    
    init() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.addEventListener('keyup', (e) => this.handleKeyRelease(e));
    }
    
    handleKeyPress(event) {
        const key = this.getKeyString(event);
        if (key) {
            this.activeKeys.add(key);
            this.updateMovementVector();
        }
    }
    
    handleKeyRelease(event) {
        const key = this.getKeyString(event);
        if (key) {
            this.activeKeys.delete(key);
            this.updateMovementVector();
        }
    }
    
    getKeyString(event) {
        // Arrow keys
        if (event.key === 'ArrowUp') return '↑';
        if (event.key === 'ArrowDown') return '↓';
        if (event.key === 'ArrowLeft') return '←';
        if (event.key === 'ArrowRight') return '→';
        
        // WASD
        if (event.key === 'w' || event.key === 'W') return '↑';
        if (event.key === 's' || event.key === 'S') return '↓';
        if (event.key === 'a' || event.key === 'A') return '←';
        if (event.key === 'd' || event.key === 'D') return '→';
        
        // IJKL
        if (event.key === 'i' || event.key === 'I') return '↑';
        if (event.key === 'k' || event.key === 'K') return '↓';
        if (event.key === 'j' || event.key === 'J') return '←';
        if (event.key === 'l' || event.key === 'L') return '→';
        
        return null;
    }
    
    updateMovementVector() {
        if (this.activeKeys.size === 0) {
            this.movementVector = { x: 0, y: 0 };
            this.isActive = false;
            return;
        }
        
        this.isActive = true;
        
        let x = 0;
        let y = 0;
        
        if (this.activeKeys.has('↑')) y -= 1;
        if (this.activeKeys.has('↓')) y += 1;
        if (this.activeKeys.has('←')) x -= 1;
        if (this.activeKeys.has('→')) x += 1;
        
        // Normalize diagonal movement
        const magnitude = Math.hypot(x, y);
        if (magnitude > 0) {
            x = (x / magnitude) * this.movementSpeed;
            y = (y / magnitude) * this.movementSpeed;
        }
        
        this.movementVector = { x, y };
    }
}
