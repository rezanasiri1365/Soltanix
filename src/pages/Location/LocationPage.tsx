import { useState } from "react";
import {requestUserLocation,saveUserLocation,type UserLocation} from "../../services/LocationServices";

import "./LocationPage.css";

interface Props {
  onLocationSaved: (location: UserLocation) => void;
  onLoginClick: () => void;
}

function LocationPage({onLocationSaved,onLoginClick}: Props) {

  const [address, setAddress] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // دریافت موقعیت GPS
  const handleGetLocation = () => {
    setLoading(true);
    setMessage("");

    requestUserLocation(
      (lat, lng) => {
        setLatitude(lat);
        setLongitude(lng);
        setLoading(false);

        setMessage("موقعیت مکانی دریافت شد. آدرس را وارد کنید.");
      },
      error => {
        setLoading(false);
        setMessage(error);
      }
    );
  };

  // ثبت موقعیت
  const handleSaveLocation = () => {
    if (!address.trim()) {
      setMessage("لطفاً آدرس خود را وارد کنید.");
      return;
    }

    const location: UserLocation = {
      address: address.trim(),
      latitude,
      longitude,
      savedAt: new Date().toISOString()
    };

    saveUserLocation(location);

    onLocationSaved(location);
  };

  return (
    <main className="location-page" dir="rtl">

      <div className="location-container">

        <div className="location-header">
          <div className="location-logo">
            <span>G</span>
          </div>

          <h1>به مدیریت مجموعه فروشگاههای سلطانی خوش آمدید</h1>

          <p>
            برای مشاهده فروشگاه‌ها و ثبت سفارش،
            ابتدا موقعیت خود را مشخص کنید.
          </p>
        </div>

        <section className="location-panel">

          <div className="location-panel-title">
            <h2>انتخاب موقعیت مکانی</h2>

            <p>
              آدرس محل دریافت سفارش را وارد کنید.
            </p>
          </div>

          {/* محل نمایش نقشه بلد در مرحله بعد */}
          <div className="location-map">

            <div className="map-placeholder">

              <div className="map-pin">
                <span>📍</span>
              </div>

              <h3>نقشه بلد</h3>

              <p>
                پس از دریافت کلید API، نقشه تعاملی
                در این قسمت نمایش داده می‌شود.
              </p>

            </div>

          </div>

          <button
            type="button"
            className="gps-button"
            onClick={handleGetLocation}
            disabled={loading}
          >
            <span>◎</span>
            {loading
              ? "در حال دریافت موقعیت..."
              : "استفاده از موقعیت مکانی فعلی"}
          </button>

          <div className="location-form">

            <label htmlFor="user-address">
              آدرس محل تحویل سفارش
            </label>

            <textarea
              id="user-address"
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="استان، شهر، محله، خیابان و پلاک را وارد کنید..."
              rows={3}
            />

            {latitude !== null && longitude !== null && (
              <div className="coordinates">
                <span>
                  عرض جغرافیایی: {latitude.toFixed(6)}
                </span>

                <span>
                  طول جغرافیایی: {longitude.toFixed(6)}
                </span>
              </div>
            )}

            {message && (
              <div className="location-message">
                {message}
              </div>
            )}

            <button
              type="button"
              className="save-location-button"
              onClick={handleSaveLocation}
            >
              ثبت موقعیت
            </button>

          </div>

          <div className="location-divider">
            <span>یا</span>
          </div>

          <button
            type="button"
            className="login-button"
            onClick={onLoginClick}
          >
            ورود / ثبت‌نام
          </button>

          <p className="location-footer">
            برای ثبت سفارش، ابتدا آدرس محل تحویل را مشخص کنید.
          </p>

        </section>

      </div>

    </main>
  );
}

export default LocationPage;