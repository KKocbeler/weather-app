export interface HourlyForecast {
  time: string;
  icon: string;
  temp: number;
};

export interface DailyForecast {
  day: string;
  icon: string;
  average: number; 
  nightTemp: number;
  dayTemp: number;
  hours: HourlyForecast[];
};

export interface CityWeather {
  country: string;
  city: string;
  feelslike: number;
  humidity: string;
  wind: number;
  precipitation: number;
  dailyForecast: DailyForecast[];
};

export interface UnitKey {
  temperature: string;
  wind: string;
  precipitation: string;
}