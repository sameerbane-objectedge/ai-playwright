export interface UserCredentials {
  readonly username: string;
  readonly password: string;
}

export interface EnvironmentConfig {
  readonly baseUrl: string;
  readonly apiBaseUrl: string;
  readonly users: {
    readonly admin: UserCredentials;
    readonly user: UserCredentials;
  };
  readonly timeout: {
    readonly default: number;
    readonly navigation: number;
  };
  readonly environment: string;
}
