import { z } from "zod";

export const registerSchema = z
  .object({
    email: z.string().min(1, "Email обязателен").email("Некорректный email"),

    name: z
      .string()
      .min(1, "Имя обязательно")
      .min(2, "Минимум 2 символа")
      .regex(/^[A-Za-zА-Яа-яЁё]+$/, "Только буквы"),

    surname: z
      .string()
      .min(1, "Фамилия обязательна")
      .min(2, "Минимум 2 символа")
      .regex(/^[A-Za-zА-Яа-яЁё]+$/, "Только буквы"),

    password: z
      .string()
      .min(1, "Пароль обязателен")
      .min(6, "Минимум 6 символов")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d).+$/,
        "Пароль должен содержать буквы и цифры",
      ),

    confirmPassword: z.string().min(1, "Подтверждение обязательно"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Пароли не совпадают",
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
