import { Resend } from "resend";
import { EmailSubscription, EmailRequest, EmailResponse } from "../shared/email";

const resend = new Resend(process.env.RESEND_API_KEY);

// In-memory storage for subscriptions (in production, use a database)
const subscriptions: Map<string, EmailSubscription> = new Map();

// Suggestions data
const suggestions = [
  {
    day: 1,
    title: "The Doorway Moment",
    description:
      "Meet in the doorway. One partner pulls the other in by the waist and whispers something they want tonight.",
  },
  {
    day: 2,
    title: "The Three-Minute Kiss",
    description:
      "Set a 3-minute timer: one person may kiss anywhere above the shoulders; switch when it ends.",
  },
  {
    day: 3,
    title: "Slow Undressing",
    description:
      "Sit facing each other fully dressed. Remove one item of your partner's clothing every 60 seconds.",
  },
  {
    day: 4,
    title: "Guided Touch",
    description:
      "Stand behind your partner, wrap your arms around them, and guide their hands to where you want touch.",
  },
  {
    day: 5,
    title: "Fingertip Traces",
    description:
      "Lie down and let your partner trace slow lines over your body with only their fingertips. No talking.",
  },
  {
    day: 6,
    title: "Slow Dance",
    description:
      "Choose a slow song. Dance pressed close, hands exploring but staying above clothes.",
  },
  {
    day: 7,
    title: "Tease Permission",
    description:
      'Take turns giving "tease permission": one small kiss somewhere you choose, then stop until invited again.',
  },
  {
    day: 8,
    title: "Eye Contact",
    description:
      "One partner sits; the other stands between their knees. Maintain eye contact for a full minute before touching.",
  },
  {
    day: 9,
    title: "Scarf Guidance",
    description:
      "Use a scarf to gently guide where your partner stands, sits, or turns—no restraint, only direction.",
  },
  {
    day: 10,
    title: "Secret Desire",
    description:
      "Write a desire on a slip of paper. Your partner reads it silently and begins acting on it at their pace.",
  },
  {
    day: 11,
    title: "Fantasy Opening",
    description:
      "Share one secret fantasy you haven't told each other. Explore only the opening moment of it together.",
  },
  {
    day: 12,
    title: "Touch in Darkness",
    description:
      "Close the lights. One person leads the other around the room using touch alone.",
  },
  {
    day: 13,
    title: "Role Reversal",
    description:
      "Set a rule: only one partner may use their hands; the other may use only their mouth for soft, slow contact.",
  },
  {
    day: 14,
    title: "Piece by Piece",
    description:
      "Sit on the couch. One partner slowly unbuttons or unzips the other's clothing piece by piece.",
  },
  {
    day: 15,
    title: "Front and Back",
    description:
      "Stand face to face. One person may touch only the partner's back; the other may touch only the front.",
  },
  {
    day: 16,
    title: "Massage Pause",
    description:
      "Trade massages, but each must end in a deliberate pause of anticipation before switching roles.",
  },
  {
    day: 17,
    title: "New Territory",
    description:
      "Pick a spot in the house you've never been intimate in. Share one minute of slow kisses there.",
  },
  {
    day: 18,
    title: "Blindfolded Surprise",
    description:
      "Blindfold one partner. Let the other give three deliberate touches in unexpected places.",
  },
  {
    day: 19,
    title: "Household Prop",
    description:
      "Choose one household object as a prop (scarf, pillow, blanket). Use it to guide or tease, not restrain.",
  },
  {
    day: 20,
    title: "Synchronized Breathing",
    description:
      "Sit with your partner between your legs and breathe together until you feel your bodies sync.",
  },
  {
    day: 21,
    title: "Focused Attention",
    description:
      "Pick a body part (shoulders, neck, lower back). Focus all attention there for two minutes.",
  },
  {
    day: 22,
    title: "Heat Rating",
    description:
      'Give each other a "heat rating" from 1–10 for the moment. Commit to raising it by two points together.',
  },
  {
    day: 23,
    title: "Minute by Minute",
    description:
      "Start fully clothed on the bed. Each minute, one person changes only one small thing about the other's outfit.",
  },
  {
    day: 24,
    title: "Under the Blanket",
    description:
      "Lay side by side under a blanket. One partner decides where the first touch happens.",
  },
  {
    day: 25,
    title: "Three Deep Kisses",
    description:
      "Sit on your partner's lap facing them. Share three slow kisses, each one deeper than the last.",
  },
];

export async function subscribeToEmails(
  request: EmailRequest
): Promise<EmailResponse> {
  try {
    // Validate emails
    if (!request.email1 || !request.email2) {
      return {
        success: false,
        message: "Both email addresses are required",
      };
    }

    if (!request.notificationTime || !request.timezone) {
      return {
        success: false,
        message: "Notification time and timezone are required",
      };
    }

    // Create subscription
    const subscriptionId = `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const subscription: EmailSubscription = {
      id: subscriptionId,
      email1: request.email1,
      email2: request.email2,
      notificationTime: request.notificationTime,
      timezone: request.timezone,
      isActive: true,
      createdAt: new Date(),
      lastSentDay: 0,
    };

    subscriptions.set(subscriptionId, subscription);

    // Send confirmation emails
    await sendConfirmationEmail(request.email1, request.email2);

    return {
      success: true,
      message: "Successfully subscribed to email notifications",
      subscriptionId,
    };
  } catch (error) {
    console.error("Error subscribing to emails:", error);
    return {
      success: false,
      message: "Failed to subscribe to emails",
    };
  }
}

export async function sendConfirmationEmail(
  email1: string,
  email2: string
): Promise<void> {
  try {
    const confirmationHtml = `
      <div style="font-family: 'Playfair Display', serif; max-width: 600px; margin: 0 auto; background-color: #F5F1E8; padding: 40px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #6B2C3E; font-size: 32px; margin: 0;">25 Nights of Us</h1>
          <p style="color: #2C2C2C; font-size: 16px; margin: 10px 0 0 0;">Your advent journey begins</p>
        </div>
        
        <div style="background-color: #FFFFFF; padding: 30px; border: 2px solid #D4AF37; border-radius: 8px; margin-bottom: 20px;">
          <p style="color: #2C2C2C; font-size: 16px; line-height: 1.6;">
            Welcome to 25 Nights of Us! 🎄
          </p>
          <p style="color: #2C2C2C; font-size: 16px; line-height: 1.6;">
            You're all set to receive daily reminders of your intimate moments. Starting December 1st, you'll both receive an email each day with your spicy task for the evening.
          </p>
          <p style="color: #2C2C2C; font-size: 16px; line-height: 1.6;">
            This is your journey together—25 days to reconnect, explore, and spark something more.
          </p>
          <p style="color: #2C2C2C; font-size: 16px; line-height: 1.6; margin-bottom: 0;">
            Let the countdown begin. ✨
          </p>
        </div>
        
        <div style="text-align: center; color: #6B2C3E; font-size: 14px;">
          <p style="margin: 0;">25 Nights of Us</p>
          <p style="margin: 5px 0 0 0; color: #D4AF37;">Advent Nights That Spark Something More</p>
        </div>
      </div>
    `;

    // Send to both email addresses
    await resend.emails.send({
      from: "noreply@25nightsofus.com",
      to: [email1, email2],
      subject: "Welcome to 25 Nights of Us 🎄",
      html: confirmationHtml,
    });
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
}

export async function sendDailyReminder(
  subscription: EmailSubscription,
  day: number
): Promise<void> {
  try {
    if (day < 1 || day > 25) {
      console.log(`Invalid day: ${day}`);
      return;
    }

    const suggestion = suggestions[day - 1];

    const emailHtml = `
      <div style="font-family: 'Playfair Display', serif; max-width: 600px; margin: 0 auto; background-color: #F5F1E8; padding: 40px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #6B2C3E; font-size: 32px; margin: 0;">25 Nights of Us</h1>
          <p style="color: #D4AF37; font-size: 18px; margin: 10px 0 0 0;">December ${day}</p>
        </div>
        
        <div style="background-color: #FFFFFF; padding: 30px; border: 2px solid #D4AF37; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #6B2C3E; font-size: 24px; margin: 0 0 20px 0; font-family: 'Playfair Display', serif;">
            ${suggestion.title}
          </h2>
          
          <p style="color: #2C2C2C; font-size: 16px; line-height: 1.8; margin: 0 0 20px 0;">
            ${suggestion.description}
          </p>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://25nightsofus.com" style="background-color: #6B2C3E; color: #F5F1E8; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-size: 16px; display: inline-block;">
              Open App
            </a>
          </div>
        </div>
        
        <div style="text-align: center; color: #6B2C3E; font-size: 14px;">
          <p style="margin: 0;">✨ ${25 - day} nights remaining ✨</p>
        </div>
      </div>
    `;

    await resend.emails.send({
      from: "noreply@25nightsofus.com",
      to: [subscription.email1, subscription.email2],
      subject: `25 Nights of Us - December ${day}: ${suggestion.title}`,
      html: emailHtml,
    });

    // Update last sent day
    subscription.lastSentDay = day;
  } catch (error) {
    console.error("Error sending daily reminder:", error);
  }
}

export function getSubscriptions(): EmailSubscription[] {
  return Array.from(subscriptions.values());
}

export function getSubscriptionById(id: string): EmailSubscription | undefined {
  return subscriptions.get(id);
}

export function updateSubscription(
  id: string,
  updates: Partial<EmailSubscription>
): boolean {
  const subscription = subscriptions.get(id);
  if (!subscription) return false;

  Object.assign(subscription, updates);
  subscriptions.set(id, subscription);
  return true;
}

export function deleteSubscription(id: string): boolean {
  return subscriptions.delete(id);
}
