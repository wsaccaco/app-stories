import {Platform, StyleSheet} from "react-native";

const bookCardStyles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        margin: 10,
        alignItems: 'center',
    },
    imageWrapper: {
        width: '100%',
        aspectRatio: 0.66,
        borderRadius: 8,
        marginBottom: 10,
        overflow: 'hidden', // Asegura que los bordes redondeados funcionen bien
        // Pega aquí los estilos de Sombra (shadows/elevation)
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 5,
            },
            android: {
                elevation: 10,
            },
        }),
    },
    coverImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        borderRadius: 8,
    },
    storyTitle: {
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        paddingHorizontal: 5,
    },
});

export default bookCardStyles;