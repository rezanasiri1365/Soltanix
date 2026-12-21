import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CompleteProfilePage.css";

export default function CompleteProfilePage() {
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!firstName.trim() || !lastName.trim() || !address.trim()) {
            setError("لطفاً تمام فیلدها را تکمیل کنید.");
            return;
        }

        const profile = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            address: address.trim(),
        };

        try {
            localStorage.setItem(
                "soltanix_profile",
                JSON.stringify(profile)
            );
            navigate("/home", { replace: true });
        } catch {
            setError("ذخیره اطلاعات در مرورگر انجام نشد.");
        }
    }

    return (
        <section className="complete-profile-page" dir="rtl">
            <div className="complete-profile-card">
                <h1>تکمیل ثبت‌نام</h1>
                <p>برای ثبت اطلاعات مشتری، فرم زیر را تکمیل کنید.</p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="firstName">نام</label>
                    <input
                        id="firstName"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="نام خود را وارد کنید"
                        autoComplete="given-name"
                        required
                    />

                    <label htmlFor="lastName">نام خانوادگی</label>
                    <input
                        id="lastName"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="نام خانوادگی خود را وارد کنید"
                        autoComplete="family-name"
                        required
                    />

                    <label htmlFor="address">آدرس</label>
                    <textarea
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="شهر، خیابان، کوچه، پلاک و واحد"
                        autoComplete="street-address"
                        rows={3}
                        required
                    />

                    {error && <div role="alert">{error}</div>}

                    <button type="submit">ذخیره و ادامه</button>
                </form>
            </div>
        </section>
    );
}