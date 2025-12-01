import cron from "node-cron";
import { getSubscriptions, sendDailyReminder } from "./email";

/**
 * Convert a time string (HH:mm) and timezone to a cron expression
 * Returns a cron expression that runs at the specified time in the user's timezone
 */
function timeToCronExpression(
  timeStr: string,
  timezone: string
): { expression: string; timezone: string } {
  const [hours, minutes] = timeStr.split(":").map(Number);

  // Cron format: minute hour day month dayOfWeek
  // We use the timezone parameter to tell node-cron to interpret times in that timezone
  const cronExpression = `${minutes} ${hours} * * *`;

  return {
    expression: cronExpression,
    timezone,
  };
}

/**
 * Get the current day of December (1-25)
 * Returns 0 if not in December or day is outside 1-25 range
 */
function getCurrentDecemberDay(): number {
  const now = new Date();
  const month = now.getMonth(); // 0-11
  const date = now.getDate(); // 1-31

  // Only return day if we're in December (month 11) and day is 1-25
  if (month === 11 && date >= 1 && date <= 25) {
    return date;
  }

  return 0;
}

/**
 * Initialize the email scheduler
 * This will check subscriptions and send emails at the scheduled times
 */
export function initializeEmailScheduler(): void {
  console.log("🎄 Initializing email scheduler...");

  // Run every minute to check if we need to send emails
  // This is more reliable than trying to schedule individual cron jobs for each subscription
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      const currentDay = getCurrentDecemberDay();

      // Skip if not in December or outside day range
      if (currentDay === 0) {
        return;
      }

      const subscriptions = getSubscriptions();

      for (const subscription of subscriptions) {
        if (!subscription.isActive) continue;

        // Check if we've already sent for this day
        if (subscription.lastSentDay === currentDay) {
          continue;
        }

        // Check if it's time to send
        if (shouldSendEmail(subscription.notificationTime, subscription.timezone)) {
          console.log(
            `📧 Sending email for day ${currentDay} to ${subscription.email1} and ${subscription.email2}`
          );
          await sendDailyReminder(subscription, currentDay);
        }
      }
    } catch (error) {
      console.error("Error in email scheduler:", error);
    }
  });

  console.log("✅ Email scheduler initialized");
}

/**
 * Check if it's time to send an email based on the subscription's notification time and timezone
 */
function shouldSendEmail(notificationTime: string, timezone: string): boolean {
  try {
    const now = new Date();

    // Create a formatter for the user's timezone
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const hour = parts.find((p) => p.type === "hour")?.value || "00";
    const minute = parts.find((p) => p.type === "minute")?.value || "00";

    const currentTime = `${hour}:${minute}`;
    const [notifHour, notifMinute] = notificationTime.split(":");

    // Check if current time matches notification time (within the same minute)
    // We allow a 1-minute window to account for scheduler timing
    const currentHourNum = parseInt(hour);
    const currentMinNum = parseInt(minute);
    const notifHourNum = parseInt(notifHour);
    const notifMinNum = parseInt(notifMinute);

    // Match if hour and minute are the same
    if (currentHourNum === notifHourNum && currentMinNum === notifMinNum) {
      return true;
    }

    return false;
  } catch (error) {
    console.error("Error checking if should send email:", error);
    return false;
  }
}

/**
 * Stop the email scheduler
 */
export function stopEmailScheduler(): void {
  cron.getTasks().forEach((task) => {
    task.stop();
  });
  console.log("🛑 Email scheduler stopped");
}
