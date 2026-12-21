import { Link } from "react-router-dom";
import "./ProfilePage.css";

type CustomerProfile = {
    firstName: string;
    lastName: string;
    address: string;
};

function getProfile(): CustomerProfile | null {
    try {
        const data = localStorage.getItem("soltanix_profile");
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

export default function ProfilePage() {
    const profile = getProfile();

    return (
        <section className="profile-page" dir="rtl">
            <div className="profile-card">
                <h1>حساب کاربری</h1>

                {profile ? (
                    <>
                        <div className="profile-field">
                            <span>نام و نام خانوادگی</span>
                            <strong>
                                {profile.firstName} {profile.lastName}
                            </strong>
                        </div>

                        <div className="profile-field">
                            <span>آدرس</span>
                            <strong>{profile.address}</strong>
                        </div>
                    </>
                ) : (
                    <p>هنوز اطلاعات حساب کاربری خود را تکمیل نکرده‌اید.</p>
                )}

                <Link
                    className="profile-edit-link"
                    to="/complete-profile"
                >
                    {profile ? "ویرایش اطلاعات" : "تکمیل ثبت‌نام"}
                </Link>
            </div>
        </section>
    );
}