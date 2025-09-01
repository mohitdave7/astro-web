import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    { sign: "Aries", date: "2025-08-30", horoscope: "You will discover fresh opportunities and bold moves today." },
    { sign: "Taurus", date: "2025-08-30", horoscope: "Patience and consistency will guide your path today." },
    { sign: "Gemini", date: "2025-08-30", horoscope: "Conversations bring clarity—listen carefully." },
    { sign: "Cancer", date: "2025-08-30", horoscope: "Focus on family and inner peace to recharge your energy." },
    { sign: "Leo", date: "2025-08-30", horoscope: "Your leadership will inspire others today—shine bright!" },
    { sign: "Virgo", date: "2025-08-30", horoscope: "Details matter—stay organized and success will follow." },
    { sign: "Libra", date: "2025-08-30", horoscope: "Balance is key—take time for yourself and relationships." },
    { sign: "Scorpio", date: "2025-08-30", horoscope: "Your intuition is strong—trust it and take bold steps." },
    { sign: "Sagittarius", date: "2025-08-30", horoscope: "Adventure awaits—explore and expand your horizons." },
    { sign: "Capricorn", date: "2025-08-30", horoscope: "Hard work pays off—keep your eyes on long-term goals." },
    { sign: "Aquarius", date: "2025-08-30", horoscope: "Innovation flows—share your unique vision with others." },
    { sign: "Pisces", date: "2025-08-30", horoscope: "Dreams inspire—channel your creativity into reality." },
  ];

  return NextResponse.json(mockData);
}
