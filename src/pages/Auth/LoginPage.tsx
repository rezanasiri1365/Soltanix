import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function normalizeMobile(value: string): string {
    return value
        .trim()
        .replace(/[۰-۹]/g, (digit) =>
            String(digit.charCodeAt(0) - 0x06F0)
        )
        .replace(/[٠-٩]/g, (digit) =>
            String(digit.charCodeAt(0) - 0x0660)
        );
}

function isValidMobile(value: string): boolean {
    return /^09[0-9]{9}$/.test(normalizeMobile(value));
}

function LoginPage() {
    const [mobile, setMobile] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const normalizedMobile = normalizeMobile(mobile);

        if (!isValidMobile(normalizedMobile)) {
            setError("شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.");
            return;
        }

        setError("");

        navigate("/verify-code", {
            state: { mobile: normalizedMobile },
        });
    };

    return (
        <div className="auth-page" dir="rtl">
            <div className="auth-container">
                <div className="auth-logo">
                    <span>Soltanix</span>
                </div>

                <div className="auth-content">
                    <h1 style={{ textAlign: "center" }}>
                        سلام! خوش آمدید
                    </h1>

                    <p
                        className="auth-description"
                        style={{ textAlign: "center" }}
                    >
                        برای ادامه، شماره موبایل خود را وارد کنید.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="auth-form"
                        noValidate
                    >
                        <label htmlFor="mobile">شماره موبایل</label>

                        <input
                            id="mobile"
                            name="mobile"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            dir="ltr"
                            maxLength={11}
                            value={mobile}
                            onChange={(e) => {
                                setMobile(
                                    normalizeMobile(e.target.value)
                                        .replace(/[^0-9]/g, "")
                                );
                                setError("");
                            }}
                            placeholder="09123456789"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? "mobile-error" : undefined}
                        />

                        {error && (
                            <p
                                id="mobile-error"
                                className="auth-error"
                                role="alert"
                            >
                                {error}
                            </p>
                        )}

                        <button type="submit" className="auth-submit">
                            ادامه
                        </button>
                    </form>

                    <p className="auth-terms">
                        با ورود یا ثبت‌نام، شرایط و قوانین استفاده از
                        سولتانیکس را می‌پذیرید.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;