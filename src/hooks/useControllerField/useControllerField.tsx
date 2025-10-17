import { Control, FieldValues, Path, useController, RegisterOptions } from 'react-hook-form';

interface UseControlledFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: any;
}

interface ControlledFieldReturn {
  value: any;
  onChange: (value: any) => void;
  onBlur: () => void;
  error?: string;
}

/**
 * Hook genérico para conectar cualquier campo con React Hook Form
 *
 * @example
 * // Para TextInput
 * const emailField = useControlledField({ control, name: 'email', rules: validationRules.email });
 * <Input {...emailField} onChangeText={emailField.onChange} />
 *
 * @example
 * // Para Switch/Checkbox
 * const agreeField = useControlledField({ control, name: 'agree', defaultValue: false });
 * <Switch value={agreeField.value} onValueChange={agreeField.onChange} />
 *
 * @example
 * // Para Select/Picker
 * const countryField = useControlledField({ control, name: 'country' });
 * <Picker selectedValue={countryField.value} onValueChange={countryField.onChange} />
 */
export function useControlledField<T extends FieldValues>({
  control,
  name,
  rules,
  defaultValue,
}: UseControlledFieldProps<T>): ControlledFieldReturn {
  const {
    field: { onChange, onBlur, value },
    fieldState: { error },
  } = useController({
    control,
    name,
    rules,
    defaultValue,
  });

  return {
    value: value ?? defaultValue ?? '',
    onChange,
    onBlur,
    error: error?.message,
  };
}

/**
 * Hook especializado para inputs de texto (TextInput)
 * Renombra onChange a onChangeText para React Native
 */
export function useControlledInput<T extends FieldValues>(
  props: UseControlledFieldProps<T>,
): ControlledFieldReturn & { onChangeText: (value: any) => void } {
  const field = useControlledField(props);

  return {
    ...field,
    onChangeText: field.onChange, // Alias para React Native TextInput
  };
}

/**
 * Hook especializado para switches y checkboxes
 * Renombra onChange a onValueChange para React Native Switch
 */
export function useControlledSwitch<T extends FieldValues>(
  props: UseControlledFieldProps<T>,
): Omit<ControlledFieldReturn, 'onChange'> & { onValueChange: (value: boolean) => void } {
  const field = useControlledField(props);

  return {
    value: field.value ?? false,
    onValueChange: field.onChange,
    onBlur: field.onBlur,
    error: field.error,
  };
}

/**
 * Hook especializado para Pickers y Selects
 */
export function useControlledPicker<T extends FieldValues>(
  props: UseControlledFieldProps<T>,
): Omit<ControlledFieldReturn, 'onChange'> & {
  selectedValue: any;
  onValueChange: (value: any) => void;
} {
  const field = useControlledField(props);

  return {
    selectedValue: field.value,
    onValueChange: field.onChange,
    onBlur: field.onBlur,
    error: field.error,
    value: field.value,
  };
}
