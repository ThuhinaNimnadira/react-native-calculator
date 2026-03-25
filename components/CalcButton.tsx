import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Colors } from '../constants/colors';


interface CalcButtonProps {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
}

export default function CalcButton({ title, onPress, backgroundColor }: CalcButtonProps) {
  return (
    <TouchableOpacity 
      // 2. Ensuring we use a fallback color from your Colors file
      style={[styles.button, { backgroundColor: backgroundColor || Colors.btnDark }]} 
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
  text: {
    fontSize: 32,
    color: 'white', // You could also use Colors.white here!
    fontWeight: '400',
  }
});