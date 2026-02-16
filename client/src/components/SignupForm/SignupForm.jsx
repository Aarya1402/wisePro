import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { apiClient } from '../../lib/axios';
import Button from '../Button/Button';
import Input from '../Input/Input';
import Toggle from '../Toggle/Toggle';
import styles from './SignupForm.module.css';

const SignupForm = ({ onSignupSuccess }) => {
  const [mfaEnabled, setMfaEnabled] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (submittingRef.current) return; // prevent double-submit
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const response = await apiClient.post(
        '/api/auth/signup',
        {
          ...data,
          mfaEnabled,
        },
        { validateStatus: () => true }
      );

      const result = response.data;

      if (response.status < 200 || response.status >= 300) {
        // No form-level error display as per requirements
        console.error('Signup failed:', result.message || result);
        return;
      }

      if (onSignupSuccess) {
        onSignupSuccess(data.email);
      }
    } catch (error) {
      console.error('Signup error:', error);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h4>Create Account</h4>
      <p className={styles.subtitle}>
        Sign up to start sending money worldwide
      </p>
      <Input
        label="Full Name"
        name="name"
        placeholder="John Doe"
        register={register}
        error={errors.name?.message}
        {...register('name', {
          required: 'Full name is required',
          minLength: {
            value: 2,
            message: 'Minimum 2 characters required',
          },
        })}
      />

      <Input
        label="Email"
        name="email"
        placeholder="you@example.com"
        register={register}
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email address',
          },
        })}
      />

      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="••••••••"
        register={register}
        error={errors.password?.message}
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Minimum 6 characters required',
          },
        })}
      />

      <Toggle
        label="Enable MFA"
        checked={mfaEnabled}
        onChange={setMfaEnabled}
      />

      <Button text="Create Account" type="submit" disabled={submitting} />
    </form>
  );
};

export default SignupForm;
