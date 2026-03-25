import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import { Colors } from '../constants/colors';
import CalcButton from '../components/CalcButton';

export default function Index() {
  const [display, setDisplay] = useState('0');

  const handleNumber = (num: string) => {
    setDisplay(display === '0' ? num : display + num);
  };

  return (
    <>
    <Stack.Screen options={{ title: 'Calculator' }} />
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.buttonBoard}>
        <View style={styles.row}>
          <CalcButton title="C" backgroundColor={Colors.btnLight} onPress={() => setDisplay('0')} />
          <CalcButton title="+/-" backgroundColor={Colors.btnLight} onPress={() => {}} />
          <CalcButton title="%" backgroundColor={Colors.btnLight} onPress={() => {}} />
          <CalcButton title="/" backgroundColor={Colors.btnRight} onPress={() => {}} />
        </View>
        <View style={styles.row}>
          <CalcButton title="7" onPress={() => handleNumber('7')} />
          <CalcButton title="8" onPress={() => handleNumber('8')} />
          <CalcButton title="9" onPress={() => handleNumber('9')} />
          <CalcButton title="x" backgroundColor={Colors.btnRight} onPress={() => {}} />
        </View>
        <View style={styles.row}>
          <CalcButton title="4" onPress={() => handleNumber('4')} />
          <CalcButton title="5" onPress={() => handleNumber('5')} />
          <CalcButton title="6" onPress={() => handleNumber('6')} />
          <CalcButton title="-" backgroundColor={Colors.btnRight} onPress={() => {}} />
        </View>
        <View style={styles.row}>
          <CalcButton title="1" onPress={() => handleNumber('1')} />
          <CalcButton title="2" onPress={() => handleNumber('2')} />
          <CalcButton title="3" onPress={() => handleNumber('3')} />
          <CalcButton title="+" backgroundColor={Colors.btnRight} onPress={() => {}} />
        </View>
        <View style={styles.row}>
           <CalcButton title="🧮" onPress={() => handleNumber('0')} />
          <CalcButton title="0" onPress={() => handleNumber('0')} />
          <CalcButton title="." onPress={() => handleNumber('.')} />
          <CalcButton title="=" backgroundColor={Colors.btnRight} onPress={() => {}} />
        </View>
      </View>
    </SafeAreaView>
    </>
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  displayText: {
    fontSize: 64,
    color: Colors.white,
    fontWeight: '300',
  },
  buttonBoard: {
    paddingBottom: 16,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
});