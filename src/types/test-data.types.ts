export interface LoginTestData {
  readonly username: string;
  readonly password: string;
  readonly expectedResult: 'success' | 'failure';
  readonly description: string;
  readonly expectedErrorMessage?: string;
}

export interface UserData {
  readonly role: string;
  readonly username: string;
  readonly password: string;
  readonly environment: string;
}

export interface TestDataSet<T> {
  readonly name: string;
  readonly data: ReadonlyArray<T>;
}
