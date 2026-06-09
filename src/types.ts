export type UserRole = "farmer" | "buyer" | "supplier" | "researcher" | "admin" | "officer" | "investor";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  sizeHectares: number;
  primaryCrop?: string;
}

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitationRisk: number;
}
