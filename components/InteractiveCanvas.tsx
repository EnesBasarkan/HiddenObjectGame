import React, { useState } from 'react';
import { StyleSheet, View, Image, TouchableOpacity, LayoutChangeEvent } from 'react-native';
import { HiddenObjectInstance } from '../constants/GameTypes';

interface Props {
    imageSource: any;
    objects: HiddenObjectInstance[];
    foundIds: string[];
    onObjectFound: (id: string) => void;
    mapWidth: number; // Logical width (e.g. 2000)
    mapHeight: number; // Logical height (e.g. 1500)
}

export const InteractiveCanvas: React.FC<Props> = ({ imageSource, objects, foundIds, onObjectFound, mapWidth, mapHeight }) => {
    const [viewLayout, setViewLayout] = useState({ width: 0, height: 0 });

    const onLayout = (event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setViewLayout({ width, height });
    };

    // Calculate scaling and offsets to map screen coordinates to logical coordinates
    const getLayoutInfo = () => {
        if (viewLayout.width === 0 || viewLayout.height === 0) return { scale: 1, offsetX: 0, offsetY: 0 };

        const scaleX = viewLayout.width / mapWidth;
        const scaleY = viewLayout.height / mapHeight;
        const scale = Math.min(scaleX, scaleY); // 'contain' logic

        const renderedWidth = mapWidth * scale;
        const renderedHeight = mapHeight * scale;

        const offsetX = (viewLayout.width - renderedWidth) / 2;
        const offsetY = (viewLayout.height - renderedHeight) / 2;

        return { scale, offsetX, offsetY };
    };

    const { scale, offsetX, offsetY } = getLayoutInfo();

    const handlePress = (e: any) => {
        const { locationX, locationY } = e.nativeEvent;

        // Convert screen (view) coords to logical game coords
        const gameX = (locationX - offsetX) / scale;
        const gameY = (locationY - offsetY) / scale;

        // Check if clicked exactly on an object rect
        // Note: Better to check if we clicked the sprite image itself if we were rendering them nicely,
        // but checking the logical rect is precise enough.
        const found = objects.find(obj =>
            gameX >= obj.x &&
            gameX <= obj.x + obj.width &&
            gameY >= obj.y &&
            gameY <= obj.y + obj.height
        );

        if (found) {
            onObjectFound(found.id);
        }
    };

    return (
        <View style={styles.container} onLayout={onLayout}>
            {/* 
               We render the background image with 'contain'.
             */}
            <Image
                source={imageSource}
                style={{
                    position: 'absolute',
                    left: offsetX,
                    top: offsetY,
                    width: mapWidth * scale,
                    height: mapHeight * scale,
                }}
                resizeMode="stretch"
            />

            {/* Render Objects */}
            {objects.map(obj => {
                const isFound = foundIds.includes(obj.id);
                if (isFound) return null; // Hide if found

                // Convert logical object position to screen position + offset
                const screenX = (obj.x * scale) + offsetX;
                const screenY = (obj.y * scale) + offsetY;
                const screenW = obj.width * scale;
                const screenH = obj.height * scale;

                return (
                    <TouchableOpacity
                        key={obj.id}
                        style={{
                            position: 'absolute',
                            left: screenX,
                            top: screenY,
                            width: screenW,
                            height: screenH,
                        }}
                        onPress={() => onObjectFound(obj.id)}
                        activeOpacity={0.7}
                    >
                        <Image
                            source={obj.icon}
                            style={{ width: '100%', height: '100%' }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222', // Dark background for letterboxing
        overflow: 'hidden',
    },
    touchableArea: {
        flex: 1,
        width: '100%',
        height: '100%',
    }
});
