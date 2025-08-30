export interface RegisterResponse {
  user: {
    email: string;
    id: string;
  };
  token?: string;
}

export interface RegisterPayload
  extends Omit<SignupFormData, "confirm_password"> {}
