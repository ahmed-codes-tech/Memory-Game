export const GameHeader = () => {
    return (
        <div className="game-header">
            <h1>🎮 Memory Card Game</h1>
            <div className="stat-item">
                <span className="stat-label">Score: 0</span>
            </div>
            <div className="stat-item">
                <span className="stat-label">Moves: 0</span>
            </div>
        </div>
    );
};