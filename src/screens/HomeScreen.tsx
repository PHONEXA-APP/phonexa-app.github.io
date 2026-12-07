import Screen from '../components/Screen';
import HeaderUno from '../components/HeaderUno';
import MenuButtons from '../components/MenuButtons';

export default function HomeScreen() {
  return (
    <Screen className="with-tabbar">
      <HeaderUno />
      <main className="content">
        <h1 className="home__welcome">Bienvenido</h1>
        <MenuButtons />
      </main>
    </Screen>
  );
}
