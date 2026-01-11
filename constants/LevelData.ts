import { LevelConfig } from './GameTypes';

export const LEVEL_CONFIGS: LevelConfig[] = [
    {
        id: 1,
        name: "Clean Room Random",
        backgroundImage: require('../assets/images/room_bg.png'),
        width: 2000,
        height: 1500, // Adjusted for the new image likely
        timeLimit: 60,
        targetObjectCount: 5,
        availableObjects: [
            {
                id: 'book',
                name: 'Red Book',
                width: 80,
                height: 100,
                icon: require('../assets/images/obj_book.png')
            },
            {
                id: 'key',
                name: 'Golden Key',
                width: 60,
                height: 40,
                icon: require('../assets/images/obj_key.png')
            }
        ]
    }
];
