export interface EmailSubscription {
  id: string;
  email1: string;
  email2: string;
  notificationTime: string; // HH:mm format (24-hour)
  timezone: string; // IANA timezone (e.g., "America/New_York")
  isActive: boolean;
  createdAt: Date;
  lastSentDay?: number;
}

export interface EmailRequest {
  email1: string;
  email2: string;
  notificationTime: string;
  timezone: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
  subscriptionId?: string;
}
