import Library from "./src/app/Library/Library";
import useAppFonts from "./src/hooks/useFonts/useFonts";
import Splash from "./src/app/Splash/Splash";

export default function App() {
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return <Splash />;
  }

  return (
    <Library />
  );
}
