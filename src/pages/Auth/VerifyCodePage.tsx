
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import "./LoginPage.css";

function normalizeDigits(value: string): string {
    return value
        .replace(/[۰-۹]/g, digit =>
            String(digit.charCodeAt(0) - 0x06F0)
        )
        .replace(/[٠-٩]/g, digit =>
            String(digit.charCodeAt(0) - 0x0660)
        );
}

export default function VerifyCodePage() {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const mobile = (
        location.state as { mobile?: string } | null
    )?.mobile ?? "";

    useEffect(() => {
        if (!/^09[0-9]{9}$/.test(mobile)) {
            navigate("/login", { replace: true });
        }
    }, [mobile, navigate]);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!/^09[0-9]{9}$/.test(mobile)) {
            navigate("/login", { replace: true });
            return;
        }

        if (!/^[0-9]{4}$/.test(code)) {
            setError("لطفاً کد تأیید ۴ رقمی را وارد کنید.");
            return;
        }

        // ورود آزمایشی؛ هر کد چهاررقمی پذیرفته می‌شود.
        const isProfileCompleted = login(mobile);

        if (isProfileCompleted) {
            navigate("/home", { replace: true });
        } else {
            navigate("/complete-profile", { replace: true });
        }
    };

    return (
        <div className="auth-page" dir="rtl">
            <div className="auth-container">

                <div className="auth-logo">
                    <span>Soltanix</span>
                </div>

                <div className="auth-content">

                    <h1 style={{ textAlign: "center" }}>
                        تأیید شماره موبایل
                    </h1>

                    <p
                        className="auth-description"
                        style={{ textAlign: "center" }}
                    >
                        کد تأیید را برای شماره زیر وارد کنید.
                    </p>

                    <div className="auth-mobile-number" dir="ltr">
                        {mobile}
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="auth-form"
                        noValidate
                    >
                        <label htmlFor="code">
                            کد تأیید
                        </label>

                        <input
                            id="code"
                            name="code"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            dir="ltr"
                            maxLength={4}
                            value={code}
                            onChange={e => {
                                setCode(
                                    normalizeDigits(e.target.value)
                                        .replace(/[^0-9]/g, "")
                                        .slice(0, 4)
                                );
                                setError("");
                            }}
                            placeholder="کد ۴ رقمی"
                            aria-invalid={Boolean(error)}
                            aria-describedby={
                                error ? "code-error" : undefined
                            }
                        />

                        {error && (
                            <p
                                id="code-error"
                                className="auth-error"
                                role="alert"
                            >
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="auth-submit"
                        >
                            تأیید و ورود
                        </button>
                    </form>

                    <Link className="auth-back" to="/login">
                        تغییر شماره موبایل
                    </Link>

                </div>
            </div>
        </div>
    );
}
