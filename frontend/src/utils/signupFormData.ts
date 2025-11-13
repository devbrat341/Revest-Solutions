export interface FieldConfig {
  id: string;
  label: string;
  type: 'TEXT' | 'LIST' | 'RADIO';
  required: boolean;
  defaultValue?: string;
  options?: { value: string; label: string }[];
  validation?: {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    message?: string;
  };
}

export const signupFormFields: FieldConfig[] = [
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'TEXT',
    required: true,
    validation: {
      minLength: 2,
      maxLength: 200,
      message: 'Full name must be between 2 and 200 characters',
    },
  },
  {
    id: 'email',
    label: 'Email',
    type: 'TEXT',
    required: true,
    validation: {
      pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
      message: 'Please enter a valid email address',
    },
  },
  {
    id: 'gender',
    label: 'Gender',
    type: 'RADIO',
    required: true,
    options: [
      { value: 'MALE', label: 'Male' },
      { value: 'FEMALE', label: 'Female' },
      { value: 'OTHER', label: 'Other' },
    ],
  },
  {
    id: 'password',
    label: 'Password',
    type: 'TEXT',
    required: true,
    validation: {
      minLength: 6,
      message: 'Password must be at least 6 characters',
    },
  },
];

export const loginFormFields: FieldConfig[] = [
  {
    id: 'email',
    label: 'Email',
    type: 'TEXT',
    required: true,
    validation: {
      pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
      message: 'Please enter a valid email address',
    },
  },
  {
    id: 'password',
    label: 'Password',
    type: 'TEXT',
    required: true,
    validation: {
      minLength: 6,
      message: 'Password must be at least 6 characters',
    },
  },
];
