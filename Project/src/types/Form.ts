import z from "zod";

export const LoginFormSchema = z.object({
  email: z.email(),
  password: z.string().nonempty(),
});

export type LoginUserForm = z.infer<typeof LoginFormSchema>;

export const RegisterFormSchema = z.object({
  email: z.email().nonempty(),
  name: z.string().nonempty(),
  surname: z.string().nonempty(),
  password: z.string().nonempty(),
  confirmPassword: z.string().nonempty(),
});

export type RegisterUserForm = z.infer<typeof RegisterFormSchema>;

export type RegisterUserData = Omit<RegisterUserForm, 'confirmPassword'>;

export const SearchSchema = z.object({
  query: z.string(),
});

export type SearchForm = z.infer<typeof SearchSchema>;