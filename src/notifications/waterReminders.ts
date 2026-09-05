import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export interface ReminderTime {
  hour: number;
  minute: number;
}

/** Spread across waking hours; replace with adaptive timing once weak-point data exists. */
export const DEFAULT_WATER_REMINDER_TIMES: ReminderTime[] = [
  { hour: 9, minute: 0 },
  { hour: 11, minute: 30 },
  { hour: 14, minute: 0 },
  { hour: 16, minute: 30 },
  { hour: 19, minute: 0 },
];

export async function requestNotificationPermission(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

const WATER_REMINDER_CATEGORY = 'water-reminder';

export async function scheduleWaterReminders(times: ReminderTime[] = DEFAULT_WATER_REMINDER_TIMES) {
  await cancelWaterReminders();

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('water-reminders', {
      name: 'Lembretes de água',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  for (const time of times) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Hora de beber água 💧',
        body: 'Um copo agora já conta pra sua meta de hoje.',
        data: { category: WATER_REMINDER_CATEGORY },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: time.hour,
        minute: time.minute,
      },
    });
  }
}

export async function cancelWaterReminders() {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  const ours = scheduled.filter((n) => n.content.data?.category === WATER_REMINDER_CATEGORY);
  await Promise.all(ours.map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));
}
