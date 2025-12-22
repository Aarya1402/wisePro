import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import Input from "../Input/Input";
import Button from "../Button/Button";
import Toggle from "../Toggle/Toggle";
import styles from "./SignupForm.module.css";
import { BASIC_URL } from "../../config/api";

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
      const response = await fetch(`${BASIC_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          mfaEnabled,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        // No form-level error display as per requirements
        console.error("Signup failed:", result.message || result);
        return;
      }

      if (onSignupSuccess) {
        onSignupSuccess(data.email);
      }
    } catch (error) {
      console.error("Signup error:", error);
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
        {...register("name", {
          required: "Full name is required",
          minLength: {
            value: 2,
            message: "Minimum 2 characters required",
          },
        })}
      />

      <Input
        label="Email"
        name="email"
        placeholder="you@example.com"
        register={register}
        error={errors.email?.message}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email address",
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
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Minimum 6 characters required",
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

