import * as FontDisplay from "expo-font";

function useAppFonts() {
    const [fontsLoaded] = FontDisplay.useFonts({
        'Poppins-Regular': require('../../../assets/fonts/Poppins-Regular.ttf'),
        'Poppins-Bold': require('../../../assets/fonts/Poppins-Bold.ttf'),
        'Lora-Regular': require('../../../assets/fonts/Lora-Regular.ttf'),
    });

    return fontsLoaded;
}

export default useAppFonts;