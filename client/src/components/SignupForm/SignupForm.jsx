import { useState } from "react";
import { useForm } from "react-hook-form";
import Input from "../Input/Input";
import Button from "../Button/Button";
import Toggle from "../Toggle/Toggle";
import styles from "./SignupForm.module.css";

const SignupForm = () => {
  const [mfaEnabled, setMfaEnabled] = useState(false); // ✅ default OFF

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("SIGNUP DATA:", {
      ...data,
      mfaEnabled,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h4>Create Account</h4>
      <p className={styles.subtitle}>
        Sign up to start sending money worldwide
      </p>
      <Input
        label="Full Name"
        name="name"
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

      <Button text="Create Account" />
    </form>
  );
};

export default SignupForm;
