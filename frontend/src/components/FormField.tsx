'use client';

import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { FieldConfig } from '@/utils/signupFormData';

interface FormFieldProps {
  field: FieldConfig;
  register: UseFormRegister<any>;
  errors: FieldErrors;
}

export default function FormField({ field, register, errors }: FormFieldProps) {
  const errorMessage = errors[field.id]?.message as string | undefined;

  const getValidationRules = () => {
    const rules: any = {
      required: field.required ? `${field.label} is required` : false,
    };

    if (field.validation) {
      if (field.validation.pattern) {
        rules.pattern = {
          value: new RegExp(field.validation.pattern),
          message: field.validation.message || 'Invalid format',
        };
      }
      if (field.validation.minLength) {
        rules.minLength = {
          value: field.validation.minLength,
          message: field.validation.message || `Minimum ${field.validation.minLength} characters required`,
        };
      }
      if (field.validation.maxLength) {
        rules.maxLength = {
          value: field.validation.maxLength,
          message: `Maximum ${field.validation.maxLength} characters allowed`,
        };
      }
    }

    return rules;
  };

  const renderField = () => {
    switch (field.type) {
      case 'TEXT':
        return (
          <input
            {...register(field.id, getValidationRules())}
            type={field.id.toLowerCase().includes('password') ? 'password' : 'text'}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            placeholder={`Enter ${field.label.toLowerCase()}`}
            defaultValue={field.defaultValue}
          />
        );

      case 'LIST':
        return (
          <select
            {...register(field.id, getValidationRules())}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            defaultValue={field.defaultValue}
          >
            <option value="">Select {field.label.toLowerCase()}</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'RADIO':
        return (
          <div className="flex gap-4">
            {field.options?.map((option) => (
              <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  {...register(field.id, getValidationRules())}
                  type="radio"
                  value={option.value}
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                  defaultChecked={field.defaultValue === option.value}
                />
                <span className="text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {renderField()}
      {errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  );
}
