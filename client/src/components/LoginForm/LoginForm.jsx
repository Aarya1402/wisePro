import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useToast } from '../../context/ToastContext';
import { apiClient } from '../../lib/axios';
import Button from '../Button/Button';
import Input from '../Input/Input';
import styles from './LoginForm.module.css';

const LoginForm = ({ onSuccess, onMfaRequired }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { showErrorToast } = useToast();
  const submittingRef = useRef(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    if (submittingRef.current) return; // prevent double submit
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const response = await apiClient.post('/api/auth/login', data, {
        validateStatus: () => true,
      });
      const result = response.data;

      if (response.status < 200 || response.status >= 300) {
        showErrorToast(result.message || 'Login failed');
        return;
      }

      if (result.mfaRequired) {
        if (onMfaRequired) {
          onMfaRequired(data.email);
        }
      } else if (result.token && onSuccess) {
        onSuccess(result.token);
      }
    } catch (error) {
      // Error is already handled by axios interceptor
      console.error('Login error:', error);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h4>Login</h4>
      <p className={styles.subtitle}>
        Enter email and password to access your account
      </p>
      <Input
        label="Email"
        name="email"
        placeholder="you@example.com"
        register={register}
        error={errors.email?.message}
        type="email"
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

      <Button text="Login" type="submit" disabled={submitting} />
    </form>
  );
};

export default LoginForm;
