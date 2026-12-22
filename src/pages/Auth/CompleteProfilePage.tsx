
import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAuth } from "../../Context/AuthContext";
import "./CompleteProfilePage.css";

export default function CompleteProfilePage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const { isAuthenticated, profile, completeProfile } = useAuth();

    // اگر از Checkout برای ویرایش آمده باشیم، بعد از ذخیره برمی‌گردیم.
    const returnTo = searchParams.get("returnTo");

    const [firstName, setFirstName] = useState(
        profile?.firstName ?? ""
    );

    const [lastName, setLastName] = useState(
        profile?.lastName ?? ""
    );

    const [province, setProvince] = useState(
        profile?.address.province ?? ""
    );

    const [city, setCity] = useState(
        profile?.address.city ?? ""
    );

    const [address, setAddress] = useState(
        profile?.address.description ?? ""
    );

    const [postalCode, setPostalCode] = useState(
        profile?.address.postalCode ?? ""
    );

    const [error, setError] = useState("");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!isAuthenticated) {
            navigate("/login", { replace: true });
            return;
        }

        if (
            !firstName.trim() ||
            !lastName.trim() ||
            !address.trim()
        ) {
            setError("لطفاً نام، نام خانوادگی و آدرس را تکمیل کنید.");
            return;
        }

        const updatedProfile = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),

            address: {
                province: province.trim(),
                city: city.trim(),
                description: address.trim(),
                postalCode: postalCode.trim(),

                // مختصات قبلی در صورت وجود حفظ می‌شوند.
                latitude: profile?.address.latitude ?? null,
                longitude: profile?.address.longitude ?? null,
            },
        };

        try {
            completeProfile(updatedProfile);

            if (returnTo === "checkout") {
                navigate("/checkout", { replace: true });
            } else if (returnTo === "profile") {
                navigate("/profile", { replace: true });
            } else if (returnTo === "home") {
                navigate("/home", { replace: true });
            } else {
                navigate(
                    profile ? "/profile" : "/home",
                    { replace: true }
                );
            }
        } catch {
            setError("ذخیره اطلاعات انجام نشد. دوباره تلاش کنید.");
        }
    }

    if (!isAuthenticated) {
        navigate("/login", { replace: true });
        return null;
    }

    return (
        <section className="complete-profile-page" dir="rtl">

            <div className="complete-profile-card">

                <h1>
                    {profile ? "ویرایش اطلاعات کاربری" : "تکمیل ثبت‌نام"}
                </h1>

                <p>
                    لطفاً اطلاعات خود و آدرس محل تحویل سفارش را وارد کنید.
                </p>

                <form onSubmit={handleSubmit} noValidate>

                    <label htmlFor="firstName">
                        نام
                    </label>

                    <input
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => {
                            setFirstName(e.target.value);
                            setError("");
                        }}
                        placeholder="نام خود را وارد کنید"
                        autoComplete="given-name"
                    />

                    <label htmlFor="lastName">
                        نام خانوادگی
                    </label>

                    <input
                        id="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => {
                            setLastName(e.target.value);
                            setError("");
                        }}
                        placeholder="نام خانوادگی خود را وارد کنید"
                        autoComplete="family-name"
                    />

                    <label htmlFor="province">
                        استان
                    </label>

                    <input
                        id="province"
                        type="text"
                        value={province}
                        onChange={(e) => {
                            setProvince(e.target.value);
                            setError("");
                        }}
                        placeholder="نام استان"
                        autoComplete="address-level1"
                    />

                    <label htmlFor="city">
                        شهر
                    </label>

                    <input
                        id="city"
                        type="text"
                        value={city}
                        onChange={(e) => {
                            setCity(e.target.value);
                            setError("");
                        }}
                        placeholder="نام شهر"
                        autoComplete="address-level2"
                    />

                    <label htmlFor="address">
                        آدرس محل تحویل سفارش
                    </label>

                    <textarea
                        id="address"
                        value={address}
                        onChange={(e) => {
                            setAddress(e.target.value);
                            setError("");
                        }}
                        placeholder="خیابان، کوچه، پلاک و واحد"
                        autoComplete="street-address"
                        rows={4}
                    />

                    <label htmlFor="postalCode">
                        کد پستی
                    </label>

                    <input
                        id="postalCode"
                        type="text"
                        inputMode="numeric"
                        value={postalCode}
                        onChange={(e) => {
                            setPostalCode(e.target.value);
                            setError("");
                        }}
                        placeholder="کد پستی ده رقمی"
                        autoComplete="postal-code"
                    />

                    {error && (
                        <div className="auth-error" role="alert">
                            {error}
                        </div>
                    )}

                    <button type="submit">
                        ذخیره اطلاعات و ادامه
                    </button>

                </form>

            </div>

        </section>
    );
}
