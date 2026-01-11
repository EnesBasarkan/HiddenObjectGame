import { HiddenObjectDef, HiddenObjectInstance, LevelConfig, LevelData } from '../constants/GameTypes';

export const generateRandomLevel = (config: LevelConfig): LevelData => {
    const generatedObjects: HiddenObjectInstance[] = [];
    const pool = config.availableObjects;

    for (let i = 0; i < config.targetObjectCount; i++) {
        // Pick a random object definition from the pool
        const def = pool[Math.floor(Math.random() * pool.length)];

        // Try to find a valid position 
        let attempts = 0;
        let validPosition = false;
        let x = 0;
        let y = 0;

        // Safety break to prevent infinite loops
        while (attempts < 50 && !validPosition) {
            // Keep padding from edges (e.g. 50px)
            const padding = 50;
            const maxX = config.width - def.width - padding;
            const maxY = config.height - def.height - padding;

            x = Math.floor(Math.random() * (maxX - padding)) + padding;
            y = Math.floor(Math.random() * (maxY - padding)) + padding;

            // Simple rectangle overlap check against existing objects
            let overlaps = false;
            for (const existing of generatedObjects) {
                if (
                    x < existing.x + existing.width &&
                    x + def.width > existing.x &&
                    y < existing.y + existing.height &&
                    y + def.height > existing.y
                ) {
                    overlaps = true;
                    break;
                }
            }

            if (!overlaps) {
                validPosition = true;
            }
            attempts++;
        }

        if (validPosition) {
            generatedObjects.push({
                id: `${def.id}_${i}_${Date.now()}`,
                defId: def.id,
                name: def.name,
                x,
                y,
                width: def.width,
                height: def.height,
                icon: def.icon
            });
        } else {
            console.warn(`Could not find a place for object ${def.name} after 50 attempts.`);
        }
    }

    return {
        config: config,
        objects: generatedObjects
    };
};
