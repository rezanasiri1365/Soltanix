
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <div className="page-container not-found-page">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>صفحه موردنظر پیدا نشد!</h2>
        <p>آدرس واردشده معتبر نیست یا صفحه حذف شده است.</p>

        <a href="/" className="back-home-button">
          بازگشت به صفحه اصلی
        </a>
      </div>
    </div>
  );
}

export default NotFoundPage;
