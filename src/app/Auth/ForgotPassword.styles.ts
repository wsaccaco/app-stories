import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: Platform.OS === 'ios' ? 40 : 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
    fontSize: 16,
  },
  form: {
    width: '100%',
  },
  backButton: {
    marginTop: 20,
    alignItems: 'center',
    padding: 10,
  },
  backText: {
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default styles;
