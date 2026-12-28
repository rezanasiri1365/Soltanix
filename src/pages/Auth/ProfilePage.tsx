import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import "./ProfilePage.css";

export default function ProfilePage() {
    const {
        mobile,
        profile,
        isAuthenticated,
        isProfileCompleted,
        logout
    } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <section className="profile-page" dir="rtl">
            <div className="profile-card">

                <h1>حساب کاربری</h1>

                <div className="profile-field">
                    <span>شماره موبایل</span>
                    <strong>{mobile}</strong>
                </div>

                {isProfileCompleted && profile ? (
                    <>
                        <div className="profile-field">
                            <span>نام و نام خانوادگی</span>
                            <strong>
                                {profile.firstName} {profile.lastName}
                            </strong>
                        </div>

                        <div className="profile-field">
                            <span>استان و شهر</span>
                            <strong>
                                {[
                                    profile.address.province,
                                    profile.address.city
                                ]
                                    .filter(Boolean)
                                    .join("، ") || "ثبت نشده"}
                            </strong>
                        </div>

                        <div className="profile-field">
                            <span>آدرس محل تحویل</span>
                            <strong>
                                {profile.address.description}
                            </strong>
                        </div>

                        {profile.address.postalCode && (
                            <div className="profile-field">
                                <span>کد پستی</span>
                                <strong>
                                    {profile.address.postalCode}
                                </strong>
                            </div>
                        )}
                    </>
                ) : (
                    <p>
                        هنوز اطلاعات حساب کاربری خود را تکمیل نکرده‌اید.
                    </p>
                )}

                <div className="profile-actions">

                    <Link
                        className="profile-edit-link"
                        to="/complete-profile?returnTo=profile"
                    >
                        {isProfileCompleted
                            ? "ویرایش اطلاعات"
                            : "تکمیل ثبت‌نام"}
                    </Link>

                    <button
                        type="button"
                        className="profile-logout-button"
                        onClick={handleLogout}
                    >
                        خروج از حساب کاربری
                    </button>

                </div>

            </div>
        </section>
    );
}
