// اطلاعات موقعیت مکانی کاربر
export interface UserLocation {
  address: string;
  latitude: number | null;
  longitude: number | null;
  savedAt: string;
}

const STORAGE_KEY = "soltanix_user_location";

// ذخیره موقعیت مکانی
export const saveUserLocation = (location: UserLocation): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
};

// دریافت موقعیت ذخیره‌شده
export const getUserLocation = (): UserLocation | null => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return null;
  }

  try {
    return JSON.parse(saved) as UserLocation;
  } catch {
    return null;
  }
};

// حذف موقعیت ذخیره‌شده
export const removeUserLocation = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

// دریافت موقعیت GPS
export const requestUserLocation = (
  onSuccess: (latitude: number, longitude: number) => void,
  onError: (message: string) => void
): void => {
  if (!navigator.geolocation) {
    onError("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      onSuccess(latitude, longitude);
    },
    (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        onError("دسترسی به موقعیت مکانی رد شد.");
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        onError("اطلاعات موقعیت مکانی در دسترس نیست.");
      } else if (error.code === error.TIMEOUT) {
        onError("زمان دریافت موقعیت مکانی به پایان رسید.");
      } else {
        onError("دریافت موقعیت مکانی ناموفق بود.");
      }
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }
  );
};