import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { FieldConfig } from '@/types/form.types';

interface FieldRendererProps {
  field: FieldConfig;
  control: Control<any>;
  errors: any;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({
  field,
  control,
  errors,
}) => {
  const fieldKey = `field_${field.id}`;
  const error = errors[fieldKey];

  // Validation rules
  const rules = {
    required: field.required ? `${field.name} is required` : false,
    ...(field.minLength && {
      minLength: {
        value: field.minLength,
        message: `Minimum length is ${field.minLength} characters`,
      },
    }),
    ...(field.maxLength && {
      maxLength: {
        value: field.maxLength,
        message: `Maximum length is ${field.maxLength} characters`,
      },
    }),
  };

  const baseInputClasses = `w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
    error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
  }`;

  const labelClasses = 'block text-sm font-medium text-gray-700 mb-2';

  switch (field.fieldType) {
    case 'TEXT':
      return (
        <div className="w-full">
          <label htmlFor={fieldKey} className={labelClasses}>
            {field.name}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Controller
            name={fieldKey}
            control={control}
            rules={rules}
            render={({ field: controllerField }) => (
              <input
                {...controllerField}
                id={fieldKey}
                type="text"
                className={baseInputClasses}
                minLength={field.minLength}
                maxLength={field.maxLength}
              />
            )}
          />
          {error && (
            <p className="mt-1 text-sm text-red-600">{error.message}</p>
          )}
        </div>
      );

    case 'LIST':
      return (
        <div className="w-full">
          <label htmlFor={fieldKey} className={labelClasses}>
            {field.name}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Controller
            name={fieldKey}
            control={control}
            rules={rules}
            render={({ field: controllerField }) => (
              <select
                {...controllerField}
                id={fieldKey}
                className={baseInputClasses}
              >
                <option value="">Select an option</option>
                {field.listOfValues1?.map((option, index) => (
                  <option key={index} value={String(index + 1)}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          />
          {error && (
            <p className="mt-1 text-sm text-red-600">{error.message}</p>
          )}
        </div>
      );

    case 'RADIO':
      return (
        <div className="w-full">
          <label className={labelClasses}>
            {field.name}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Controller
            name={fieldKey}
            control={control}
            rules={rules}
            render={({ field: controllerField }) => (
              <div className="flex flex-wrap gap-4 mt-2">
                {field.listOfValues1?.map((option, index) => (
                  <label
                    key={index}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      {...controllerField}
                      value={String(index + 1)}
                      checked={controllerField.value === String(index + 1)}
                      className="w-4 h-4 text-primary-600 focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
          />
          {error && (
            <p className="mt-1 text-sm text-red-600">{error.message}</p>
          )}
        </div>
      );

    default:
      return null;
  }
};
