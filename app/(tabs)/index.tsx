import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Hide the status bar to match the edge-to-edge look of the image */}
      <StatusBar hidden={true} />

      {/* --- TOP SECTION (Green) --- */}
      <View style={styles.topSection}>
        {/* Two Red Boxes */}
        <View style={styles.redBox} />
        <View style={styles.redBox} />
      </View>

      {/* --- MIDDLE SECTION (Red) --- */}
      <View style={styles.middleSection}>
        {/* Row 1 of Green Boxes */}
        <View style={styles.gridRow}>
          <View style={styles.greenBox} />
          <View style={styles.greenBox} />
          <View style={styles.greenBox} />
        </View>

        {/* Row 2 of Green Boxes */}
        <View style={styles.gridRow}>
          <View style={styles.greenBox} />
          <View style={styles.greenBox} />
          <View style={styles.greenBox} />
        </View>
      </View>

      {/* --- BOTTOM SECTION (Blue) --- */}
      <View style={styles.bottomSection}>
        {/* One Green Box in bottom right */}
        <View style={styles.greenBoxSmall} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  
  // --- SECTIONS ---
  topSection: {
    flex: 3.5, // Takes up roughly 35-40% of screen
    backgroundColor: 'green',
    flexDirection: 'row',
    justifyContent: 'space-evenly', // Spaces the two boxes evenly
    alignItems: 'center', // Centers them vertically within the green area
  },
  middleSection: {
    flex: 5, // Takes up roughly 50% of screen
    backgroundColor: 'red',
    justifyContent: 'space-evenly', // Spaces the two rows evenly vertically
    paddingVertical: 20,
  },
  bottomSection: {
    flex: 1, // Takes up roughly 10% of screen
    backgroundColor: 'blue',
    justifyContent: 'flex-end', // Pushes content to the bottom
    alignItems: 'flex-end',     // Pushes content to the right
  },

  // --- ROWS ---
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly', // Spaces the 3 boxes evenly horizontally
    alignItems: 'center',
  },

  // --- BOXES ---
  redBox: {
    width: 60,
    height: 60,
    backgroundColor: 'red',
  },
  greenBox: {
    width: 60,
    height: 60,
    backgroundColor: 'green',
  },
  greenBoxSmall: {
    width: 40, // The box in the blue area looks slightly smaller/different scale
    height: 40,
    backgroundColor: 'green',
  },
});