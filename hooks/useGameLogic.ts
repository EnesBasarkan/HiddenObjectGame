import { useState, useEffect, useCallback, useMemo } from 'react';
import { LevelConfig, LevelData } from '../constants/GameTypes';
import { generateRandomLevel } from '../utils/LevelGenerator';

export const useGameLogic = (levelConfig: LevelConfig) => {
    // Memoize generated level data so it doesn't regenerate on every render, ONLY on mount or restart
    // Actually, we want to regenerate on restart.

    const [levelData, setLevelData] = useState<LevelData | null>(null);
    const [foundObjectIds, setFoundObjectIds] = useState<string[]>([]);
    const [timeLeft, setTimeLeft] = useState(levelConfig.timeLimit);
    const [isGameOver, setIsGameOver] = useState(false);
    const [isVictory, setIsVictory] = useState(false);

    // Initialize level
    useEffect(() => {
        startNewGame();
    }, [levelConfig]);

    const startNewGame = useCallback(() => {
        const newLevel = generateRandomLevel(levelConfig);
        setLevelData(newLevel);
        setFoundObjectIds([]);
        setTimeLeft(levelConfig.timeLimit);
        setIsGameOver(false);
        setIsVictory(false);
    }, [levelConfig]);

    useEffect(() => {
        if (!levelData || isGameOver || isVictory) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsGameOver(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [levelData, isGameOver, isVictory]);

    const onObjectFound = useCallback((id: string) => {
        if (!levelData || isGameOver || isVictory) return;
        if (foundObjectIds.includes(id)) return;

        const newFound = [...foundObjectIds, id];
        setFoundObjectIds(newFound);

        if (newFound.length === levelData.objects.length) {
            setIsVictory(true);
        }
    }, [levelData, foundObjectIds, isGameOver, isVictory]);

    const restartLevel = useCallback(() => {
        startNewGame();
    }, [startNewGame]);

    return {
        levelData,
        foundObjectIds,
        timeLeft,
        isGameOver,
        isVictory,
        onObjectFound,
        restartLevel
    };
};
