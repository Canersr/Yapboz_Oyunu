import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

// Sabitler
const GRID_SIZE = 3; // 3x3 bir yapboz (9 kare)
// Kazanma durumu: 1'den 8'e kadar sıralı, 0 boş kareyi temsil eder
const INITIAL_TILES = [1, 2, 3, 4, 5, 6, 7, 8, 0]; 

// Diziyi karıştırma fonksiyonu (basit Fisher-Yates shuffle)
const shuffleTiles = (array) => {
  let arr = [...array];
  // Çözülebilir bir yapboz üretmek için daha karmaşık algoritmalar gerekse de,
  // basitlik ve pratik için bu shuffle yeterlidir.
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]; // Yer değiştirme
  }
  return arr;
};

// Kazanma durumunu kontrol etme
const isSolved = (tiles) => {
  // Kazanma durumu: [1, 2, 3, 4, 5, 6, 7, 8, 0]
  for (let i = 0; i < INITIAL_TILES.length; i++) {
    // Sadece son eleman (boşluk) 0 olmalı. Diğerleri sıralı olmalı.
    if (tiles[i] !== INITIAL_TILES[i] && i !== INITIAL_TILES.length - 1) {
      return false;
    }
  }
  // Son kontrol: Boş karo son pozisyonda mı?
  return tiles[INITIAL_TILES.length - 1] === 0;
};


// ANA COMPONENT ADINI "App" YAPTIK (App.js/App.tsx ile uyumlu olması için)
export default function App() { 
  const [tiles, setTiles] = useState(shuffleTiles(INITIAL_TILES)); // Oyun tahtası dizisi
  const [moves, setMoves] = useState(0); // Hamle sayısı

  // Kazanma kontrolü (Tahta her değiştiğinde kontrol et)
  useEffect(() => {
    // Hamle sayısı 0'dan büyükse ve çözülmüşse Alert göster
    if (isSolved(tiles)) {
      if (moves > 0) {
        Alert.alert('Tebrikler!', `Yapbozu ${moves} hamlede tamamladınız!`);
      }
    }
  }, [tiles]); // tiles dizisi değiştiğinde çalışır

  // Karonun yerini değiştirme fonksiyonu
  const handleTilePress = (index) => {
    const emptyIndex = tiles.indexOf(0); // Boş karenin indeksi

    // Basılan karonun ve boş karonun satır ve sütunlarını hesapla
    const emptyRow = Math.floor(emptyIndex / GRID_SIZE);
    const emptyCol = emptyIndex % GRID_SIZE;
    const tileRow = Math.floor(index / GRID_SIZE);
    const tileCol = index % GRID_SIZE;

    // Sadece boş karonun komşusuysa hareket edebilir:
    // Aynı satırda VEYA aynı sütunda olmalı VE aradaki fark tam 1 olmalı.
    const isAdjacent = 
      (tileRow === emptyRow && Math.abs(tileCol - emptyCol) === 1) || 
      (tileCol === emptyCol && Math.abs(tileRow - emptyRow) === 1);

    if (isAdjacent) {
      // Yeni bir karo dizisi oluştur ve yer değiştir
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      
      setTiles(newTiles); // State'i güncelle
      setMoves(m => m + 1); // Hamle sayısını artır
    }
  };

  const resetGame = () => {
    setTiles(shuffleTiles(INITIAL_TILES));
    setMoves(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kaydırmalı Yapboz ({GRID_SIZE}x{GRID_SIZE})</Text>
      <Text style={styles.movesText}>Hamle Sayısı: {moves}</Text>
      
      {/* YAPBOZ TAHTASI */}
      <View style={styles.board}>
        {tiles.map((tile, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.tile,
              tile === 0 ? styles.emptyTile : null, // Boş kare stilini uygula
            ]}
            onPress={() => handleTilePress(index)}
            disabled={tile === 0} // Boş karoya tıklamayı devre dışı bırak
          >
            <Text style={styles.tileText}>
              {tile !== 0 ? tile : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>Yeni Oyun Başlat</Text>
      </TouchableOpacity>
    </View>
  );
}

// STİL TANIMLARI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  movesText: {
    fontSize: 18,
    marginBottom: 20,
    color: '#666',
  },
  board: {
    width: 300, 
    height: 300, 
    flexDirection: 'row',
    flexWrap: 'wrap', 
    borderWidth: 3,
    borderColor: '#333',
    borderRadius: 8,
  },
  tile: {
    width: '33.333%', 
    height: '33.333%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#64B5F6', 
  },
  emptyTile: {
    backgroundColor: '#ccc', 
  },
  tileText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
  },
  resetButton: {
    marginTop: 30,
    backgroundColor: '#FF6F61', 
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  resetButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
}); 