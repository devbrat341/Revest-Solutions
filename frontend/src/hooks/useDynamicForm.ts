import { useState, useEffect } from 'react';
import { UseFormReturn, useForm } from 'react-hook-form';
import { FieldConfig } from '@/types/form.types';

export interface FormData {
  [key: string]: any;
}

export const useDynamicForm = (fields: FieldConfig[]) => {
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  // Create default values from field configuration
  const defaultValues = fields.reduce((acc, field) => {
    const fieldKey = `field_${field.id}`;
    acc[fieldKey] = field.defaultValue || '';
    return acc;
  }, {} as FormData);

  const methods: UseFormReturn<FormData> = useForm<FormData>({
    defaultValues,
    mode: 'onBlur',
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setSubmittedData(parsed);
      } catch (error) {
        console.error('Error parsing saved form data:', error);
      }
    }
  }, []);

  // Update form when fields change
  useEffect(() => {
    methods.reset(defaultValues);
  }, [fields]);

  const onSubmit = (data: FormData) => {
    // Transform field keys back to readable names
    const transformedData = Object.keys(data).reduce((acc, key) => {
      const fieldId = parseInt(key.replace('field_', ''));
      const field = fields.find((f) => f.id === fieldId);
      if (field) {
        acc[field.name] = data[key];
      }
      return acc;
    }, {} as FormData);

    setSubmittedData(transformedData);
    localStorage.setItem('formData', JSON.stringify(transformedData));
  };

  const clearSubmittedData = () => {
    setSubmittedData(null);
    localStorage.removeItem('formData');
  };

  return {
    methods,
    onSubmit,
    submittedData,
    clearSubmittedData,
  };
};
