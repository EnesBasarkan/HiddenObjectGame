// Defines a type of object that can spawn (prefab representation of what an object looks like)
export interface HiddenObjectDef {
    id: string; // e.g: 'book'
    name: string;
    width: number; // Base width in pixels
    height: number; // Base height in pixels
    icon: any; // The image source
}

// Defines a specific spawned instance of an object
export interface HiddenObjectInstance {
    id: string; // unique instance id: 'book_123'
    defId: string; // link back to def: 'book'
    name: string;
    x: number;
    y: number;
    width: number;
    height: number;
    icon: any;
}

export interface LevelConfig {
    id: number;
    name: string;
    backgroundImage: any;
    width: number; // Map width
    height: number; // Map height
    timeLimit: number;
    targetObjectCount: number; // How many objects to spawn
    availableObjects: HiddenObjectDef[]; // Pool of objects to choose from
}

export interface LevelData {
    config: LevelConfig;
    objects: HiddenObjectInstance[];
}
