class GameModel {
    constructor() {
        this.snakePosition = { x: 150, y: 150 };
        this.balls = [];
        this.tailSegments = [];
        this.nextNumber = 1;
        this.isComplete = false;
        
        this.snakeRadius = 18;
        this.ballRadius = 24;
        this.movementSpeed = 600;
        this.collisionPadding = 6;
        this.targetBallCount = 12;
        
        this.boardSize = { width: 0, height: 0 };
        this.headHistory = [];
        this.segmentSpacing = 50;
        this.minimumHistoryDistance = 2;
    }
    
    configureBoard(size) {
        if (size.width <= 0 || size.height <= 0) return;
        
        const oldSize = { ...this.boardSize };
        this.boardSize = { ...size };
        
        if ((oldSize.width === 0 && oldSize.height === 0) || this.balls.length === 0) {
            this.reset();
        } else {
            this.snakePosition = this.clamped(this.snakePosition);
        }
    }
    
    reset() {
        if (this.boardSize.width <= 0 || this.boardSize.height <= 0) return;
        
        this.snakePosition = {
            x: this.boardSize.width / 2,
            y: this.boardSize.height / 2
        };
        this.nextNumber = 1;
        this.isComplete = false;
        this.tailSegments = [];
        this.headHistory = [{ ...this.snakePosition }];
        
        const generatedBalls = [];
        for (let number = 1; number <= this.targetBallCount; number++) {
            const position = this.randomBallPosition(generatedBalls.map(b => b.position));
            generatedBalls.push({
                id: `ball-${number}`,
                number: number,
                position: position,
                isCollected: false
            });
        }
        this.balls = generatedBalls;
    }
    
    update(movementVector, deltaTime) {
        if (this.isComplete || this.boardSize.width <= 0 || this.boardSize.height <= 0) return;
        
        const dx = movementVector.x * this.movementSpeed * deltaTime;
        const dy = movementVector.y * this.movementSpeed * deltaTime;
        const proposed = {
            x: this.snakePosition.x + dx,
            y: this.snakePosition.y + dy
        };
        this.snakePosition = this.clamped(proposed);
        this.recordHeadPosition();
        this.updateTailPositions();
        this.collectIfNeeded();
    }
    
    collectIfNeeded() {
        const index = this.balls.findIndex(
            ball => ball.number === this.nextNumber && !ball.isCollected
        );
        
        if (index === -1) return;
        
        const ball = this.balls[index];
        const distance = Math.hypot(
            this.snakePosition.x - ball.position.x,
            this.snakePosition.y - ball.position.y
        );
        const collectionDistance = this.snakeRadius + this.ballRadius + this.collisionPadding;
        
        if (distance > collectionDistance) return;
        
        this.balls[index].isCollected = true;
        this.tailSegments.push({
            id: `segment-${ball.number}`,
            number: ball.number,
            position: { ...ball.position }
        });
        this.nextNumber++;
        this.isComplete = this.nextNumber > this.targetBallCount;
        this.updateTailPositions();
    }
    
    recordHeadPosition() {
        if (this.headHistory.length === 0) {
            this.headHistory.push({ ...this.snakePosition });
            return;
        }
        
        const lastPosition = this.headHistory[this.headHistory.length - 1];
        const distance = this.distanceBetween(lastPosition, this.snakePosition);
        
        if (distance < this.minimumHistoryDistance) return;
        
        this.headHistory.push({ ...this.snakePosition });
        this.trimHeadHistory();
    }
    
    updateTailPositions() {
        if (this.headHistory.length === 0) return;
        
        for (let index = 0; index < this.tailSegments.length; index++) {
            const distanceBehindHead = (index + 1) * this.segmentSpacing;
            const position = this.historicalPosition(distanceBehindHead);
            if (position) {
                this.tailSegments[index].position = { ...position };
            }
        }
    }
    
    historicalPosition(targetDistance) {
        if (this.headHistory.length <= 1) return this.headHistory[0];
        
        let travelledDistance = 0;
        
        for (let index = this.headHistory.length - 1; index >= 1; index--) {
            const current = this.headHistory[index];
            const previous = this.headHistory[index - 1];
            const segmentDistance = this.distanceBetween(current, previous);
            
            if (travelledDistance + segmentDistance >= targetDistance) {
                const remainingDistance = targetDistance - travelledDistance;
                const ratio = segmentDistance === 0 ? 0 : remainingDistance / segmentDistance;
                return {
                    x: current.x + (previous.x - current.x) * ratio,
                    y: current.y + (previous.y - current.y) * ratio
                };
            }
            
            travelledDistance += segmentDistance;
        }
        
        return this.headHistory[0];
    }
    
    trimHeadHistory() {
        const requiredDistance = Math.max(
            this.tailSegments.length + 2,
            this.targetBallCount + 2
        ) * this.segmentSpacing;
        
        let travelledDistance = 0;
        
        if (this.headHistory.length <= 2) return;
        
        for (let index = this.headHistory.length - 1; index >= 1; index--) {
            travelledDistance += this.distanceBetween(
                this.headHistory[index],
                this.headHistory[index - 1]
            );
            
            if (travelledDistance > requiredDistance) {
                this.headHistory = this.headHistory.slice(index - 1);
                return;
            }
        }
    }
    
    clamped(position) {
        return {
            x: Math.min(
                Math.max(position.x, this.snakeRadius),
                Math.max(this.snakeRadius, this.boardSize.width - this.snakeRadius)
            ),
            y: Math.min(
                Math.max(position.y, this.snakeRadius),
                Math.max(this.snakeRadius, this.boardSize.height - this.snakeRadius)
            )
        };
    }
    
    randomBallPosition(existingPositions) {
        const margin = this.ballRadius + 16;
        const minX = margin;
        const maxX = Math.max(margin, this.boardSize.width - margin);
        const minY = margin;
        const maxY = Math.max(margin, this.boardSize.height - margin);
        
        for (let i = 0; i < 100; i++) {
            const candidate = {
                x: Math.random() * (maxX - minX) + minX,
                y: Math.random() * (maxY - minY) + minY
            };
            
            const isAwayFromSnake = this.distanceBetween(candidate, this.snakePosition) > this.ballRadius * 3;
            const isAwayFromBalls = existingPositions.every(
                pos => this.distanceBetween(candidate, pos) > this.ballRadius * 2.4
            );
            
            if (isAwayFromSnake && isAwayFromBalls) {
                return candidate;
            }
        }
        
        return {
            x: Math.random() * (maxX - minX) + minX,
            y: Math.random() * (maxY - minY) + minY
        };
    }
    
    distanceBetween(first, second) {
        return Math.hypot(first.x - second.x, first.y - second.y);
    }
}
