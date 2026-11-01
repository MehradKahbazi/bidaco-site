export type AuthMethod = "password" | "otp" | "google";

export type AuthStep = "details" | "otp";

export type AuthConfig = {
  methods: AuthMethod[];
};

export type AuthFormState = {
  method: AuthMethod;
  step: AuthStep;
  error: string;
};