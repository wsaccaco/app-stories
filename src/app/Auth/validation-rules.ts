export const validationRules = {
  email: {
    required: 'El email es requerido',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Email inválido',
    },
  },
  password: {
    required: 'La contraseña es requerida',
    minLength: {
      value: 6,
      message: 'La contraseña debe tener al menos 6 caracteres',
    },
    maxLength: {
      value: 50,
      message: 'La contraseña no puede tener más de 50 caracteres',
    },
  },
  passwordStrong: {
    required: 'La contraseña es requerida',
    minLength: {
      value: 8,
      message: 'Debe tener al menos 8 caracteres',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: 'Debe contener mayúsculas, minúsculas y números',
    },
  },
};
