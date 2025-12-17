import { useForm } from "react-hook-form";
import Input from "../Input/Input";
import Button from "../Button/Button";
import styles from "./LoginForm.module.css";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("LOGIN DATA:", data);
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
        register={register}
        error={errors.email?.message}
        type="email"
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

      <Button text="Login" />
    </form>
  );
};

export default LoginForm;
