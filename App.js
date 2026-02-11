
import { useState } from 'react';
import { View, Text, Button, TextInput, FlatList } from 'react-native';

export default function App() {

  const [text, settext] = useState("");
  const [tasks, settasks] = useState([]);

  const addtask = () => {
    if (!text.trim()) {
      return;
    }
    settasks([...tasks, text]);

    settext("");
  };

  return (
    <View style={{
      flex: 1, padding: 10, backgroundColor: 'white',
    }}>
      <Text style={{ fontSize: 34, fontWeight: 'bold', textAlign: 'center' }}>
        📝To Do App
      </Text>

      <TextInput placeholder='Enter a Task' value={text}
        onChangeText={settext}
        style={{
          fontSize: 20, padding: 10, borderWidth: 2, borderRadius: 4,
          borderColor: 'blue', marginTop: 20
        }}>

      </TextInput>

      <View style={{ marginTop: 10 }}>
        <Button title='Add Task' onPress={addtask} />
      </View>
 
      <FlatList
        data={tasks}
        renderItem={({ item, index }) =>
          <Text style={{ fontSize: 28 }}>{index + 1}. {item}</Text>
        } />
    </View>
  );
}




