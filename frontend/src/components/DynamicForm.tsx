import React from 'react';
import { FormProvider } from 'react-hook-form';
import { FieldRenderer } from './FieldRenderer';
import { useDynamicForm } from '@/hooks/useDynamicForm';
import { FieldConfig } from '@/types/form.types';

interface DynamicFormProps {
  fields: FieldConfig[];
}

export const DynamicForm: React.FC<DynamicFormProps> = ({ fields }) => {
  const { methods, onSubmit, submittedData, clearSubmittedData } =
    useDynamicForm(fields);

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  return (
    <div className="py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            Dynamic Form Generator
          </h1>

          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {fields.map((field) => (
                <FieldRenderer
                  key={field.id}
                  field={field}
                  control={control}
                  errors={errors}
                />
              ))}

              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg mt-8"
              >
                Submit
              </button>
            </form>
          </FormProvider>

          {submittedData && (
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Submitted Data
                </h2>
                <button
                  onClick={clearSubmittedData}
                  className="px-4 py-2 text-sm border border-primary-600 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-200"
                >
                  Clear
                </button>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <pre className="text-sm font-mono text-gray-800 overflow-auto">
                  {JSON.stringify(submittedData, null, 2)}
                </pre>
              </div>

              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-green-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-green-800 text-sm font-medium">
                    Data saved to LocalStorage successfully!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
