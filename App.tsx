import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { HUD } from './components/HUD';
import { LEVEL_CONFIGS } from './constants/LevelData';
import { useGameLogic } from './hooks/useGameLogic';
import { LevelConfig } from './constants/GameTypes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const MainMenu = ({ onStart }: { onStart: () => void }) => (
  <View style={styles.centerContainer}>
    <Text style={styles.title}>Gizli Nesne</Text>
    <Text style={styles.subtitle}>Hidden Object Game</Text>
    <TouchableOpacity onPress={onStart} style={styles.button}>
      <Text style={styles.buttonText}>OYNA</Text>
    </TouchableOpacity>
  </View>
);

const GameScreen = ({ levelConfig, onExit }: { levelConfig: LevelConfig; onExit: () => void }) => {
  const { levelData, foundObjectIds, timeLeft, isGameOver, isVictory, onObjectFound, restartLevel } = useGameLogic(levelConfig);

  if (!levelData) {
    return (
      <View style={styles.centerContainer}>
        <Text>Bölüm Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.gameContainer}>
      {/* Top Bar Area */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onExit} style={styles.backButton}>
          <Text style={styles.backButtonText}>X</Text>
        </TouchableOpacity>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Süre</Text>
          <Text style={styles.statValue}>{timeLeft}s</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Puan</Text>
          <Text style={styles.statValue}>{foundObjectIds.length}/{levelData.objects.length}</Text>
        </View>
      </View>

      {/* Game Area - Takes remaining space */}
      <View style={styles.canvasContainer}>
        <InteractiveCanvas
          imageSource={levelData.config.backgroundImage}
          objects={levelData.objects}
          foundIds={foundObjectIds}
          onObjectFound={onObjectFound}
          mapWidth={levelData.config.width}
          mapHeight={levelData.config.height}
        />
      </View>

      {/* Bottom Panel (HUD List) */}
      <View style={styles.bottomPanel}>
        <HUD objects={levelData.objects} foundIds={foundObjectIds} layout="horizontal" />
      </View>

      {/* Modal Overlay */}
      {(isGameOver || isVictory) && (
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={[styles.overlayTitle, isVictory ? styles.textVictory : styles.textDefeat]}>
              {isVictory ? "BÖLÜM TAMAMLANDI!" : "SÜRE BİTTİ!"}
            </Text>
            <Text style={styles.scoreText}>
              Bulunan: {foundObjectIds.length}/{levelData.objects.length}
            </Text>
            <View style={styles.dialogButtons}>
              <TouchableOpacity style={[styles.button, styles.restartButton]} onPress={restartLevel}>
                <Text style={styles.buttonText}>Tekrar Dene</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.exitButton]} onPress={onExit}>
                <Text style={styles.buttonText}>Menü</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  )
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'MENU' | 'GAME'>('MENU');

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        {currentScreen === 'MENU' ? (
          <MainMenu onStart={() => setCurrentScreen('GAME')} />
        ) : (
          <GameScreen levelConfig={LEVEL_CONFIGS[0]} onExit={() => setCurrentScreen('MENU')} />
        )}
        <StatusBar style="auto" hidden={true} />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  gameContainer: {
    flex: 1,
    backgroundColor: '#2c3e50', // Dark blue/grey background
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  topBar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    backgroundColor: '#34495e',
    borderBottomWidth: 2,
    borderBottomColor: '#2c3e50',
    zIndex: 10,
  },
  statBox: {
    alignItems: 'center',
    minWidth: 60,
  },
  statLabel: {
    color: '#bdc3c7',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  statValue: {
    color: '#f1c40f', // Gold
    fontSize: 18,
    fontWeight: 'bold',
  },
  canvasContainer: {
    flex: 1, // Grow to fill space
    backgroundColor: '#000',
  },
  bottomPanel: {
    height: 120, // Fixed height for inventory
    backgroundColor: '#ecf0f1',
    borderTopWidth: 4,
    borderTopColor: '#bdc3c7',
    paddingVertical: 10,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6b4c35',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffcc00',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 24,
    color: '#eee',
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#ffcc00',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  dialog: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
    elevation: 10,
  },
  overlayTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  textVictory: {
    color: '#4CAF50',
  },
  textDefeat: {
    color: '#F44336',
  },
  scoreText: {
    fontSize: 18,
    marginBottom: 20,
    color: '#555',
  },
  dialogButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
  },
  exitButton: {
    backgroundColor: '#F44336',
  },
});
