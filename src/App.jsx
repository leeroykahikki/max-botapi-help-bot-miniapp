import { Button, Div, Header, Panel, Text, View } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

function App() {
  return (
    <View activePanel="main">
      <Panel id="main">
        <Header>VK UI Hello World</Header>
        <Div>
          <Text>Привет, мир!</Text>
          <br />
          <Button>Попробовать VK UI</Button>
        </Div>
      </Panel>
    </View>
  );
}

export default App;
