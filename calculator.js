import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const button = ({ titel, colors = '#ccc', Action }) => (
    <TouchableOpacity
      style={{
        backgroundColor: colors,
        padding: 2,
        margin: 5,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        height: 80,

      }}
      onPress={Action}
    >
      <Text style={{ fontSize: 50, color: '#000', fontWeight: 'bold' }}>{titel}</Text>
    </TouchableOpacity>
  )
  return (
    <View style={styles.container}>
      <Text>
        <View style={styles.Navbar}>
          <Text style={styles.NavbarText}>Calculator!</Text>
          <Image
            source={{ uri: 'https://img.icons8.com/ios-filled/50/000000/calculator.png' }}
            style={{ width: 30, height: 30, position: 'absolute', justifyContent: 'center', alignItems: 'center', right: 20, top: 45 }}
          />

        </View>
        <View style={styles.bodys}>
          <Text style={{ fontSize: 30, color: '#888', position: 'absolute', top: 20, right: 20 }}>{result ? '=' + result : ''}</Text>
          <Text style={styles.input1}>
            {text || '0'}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', left: 0, marginTop: 30 }}>
            {button({ titel: 'C', colors: '#FF4500', Action: () => { setText(''); setResult(''); } })}
            {button({ titel: '⌫', colors: '#f5d5ca', Action: () => setText(text.slice(0, -1) || setResult('')) })}
            {button({ titel: '%', colors: '#FFA500', Action: () => setText(text + '%') })}
            {button({
              titel: '√', colors: '#FFA500', Action: () => {
                try {
                  if (text !== '') {
                    const res = Math.sqrt(eval(text));
                    setResult(res.toString());
                  }
                  else {
                    setText('');
                  }
                } catch (e) {
                  setText('Error');
                }
              }
            })}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', marginTop: 30 }}>
            {button({ titel: '7', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '7') })}
            {button({ titel: '8', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '8') })}
            {button({ titel: '9', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '9') })}
            {button({ titel: '÷', colors: '#FFA500', Action: () => setText(text + '/') })}
            {button({ titel: '4', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '4') })}
            {button({ titel: '5', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '5') })}
            {button({ titel: '6', textAlign: 'center', alignItems: 'center', justifyContent: 'center', Action: () => setText(text + '6') })}
            {button({ titel: '×', colors: '#FFA500', Action: () => setText(text + '*') })}
            {button({ titel: '1', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '1') })}
            {button({ titel: '2', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '2') })}
            {button({ titel: '3', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '3') })}
            {button({ titel: '-', colors: '#FFA500', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '-') })}
            {button({ titel: '0', textAlign: 'center', alignItems: 'center', Action: () => setText(text + '0') })}
            {button({ titel: '.', textAlign: 'center', alignItems: 'center', paddingBottom: 20, Action: () => setText(text + '.') })}
            {button({
              titel: '=', colors: '#32CD32', Action: () => {
                try {
                  //Load the value in the text into the result and extract the text from the result.
                  if (text !== '') {
                    const res = eval(text);
                    setResult(res.toString());

                  }
                  else {
                    setText('');
                  }
                } catch (e) {
                  setText('Error');
                }
              }
            })}
            {button({ titel: '+', colors: '#FFA500', Action: () => setText(text + '+') })}

          </View>
        </View>
        <StatusBar style="auto" />

      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#fff',

  },
  Navbar: {
    height: 90,
    width: '100%',
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'left',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e2e2',
    paddingLeft: 15,
    paddingTop: 30,
    ShadowRoot: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
    },
    margin: 20,
    overflow: 'hidden',

  },
  NavbarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',

  },
  bodys: {
    flex: 1,
    width: '100%',
    paddingTop: 60,
    alignItems: 'center',
    justifyContent: 'flex-start',

  },
  input1: {
    width: '90%',
    height: 60,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 50,
    textAlign: 'right',
    color: '#000',

  },



});




