
import { useEffect, useState } from "react";
import type { Slide } from "../../../data/slider";
import "./Slider.css";

interface SliderProps {
  slides: Slide[];
}

function Slider({ slides }: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // بازگشت به اسلاید اول هنگام تغییر فروشگاه
  useEffect(() => {
    setCurrentIndex(0);
  }, [slides]);

  // حرکت خودکار اسلایدر
  useEffect(() => {
    if (!slides || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [slides]);

  if (!slides || slides.length === 0) {
    return (
      <div className="slider-empty">
        اسلایدی برای این فروشگاه ثبت نشده است.
      </div>
    );
  }

  const currentSlide = slides[currentIndex];

  // اسلاید بعدی
  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % slides.length
    );
  };

  // اسلاید قبلی
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="slider-container" dir="rtl">

      {/* عنوان بالای تصویر */}
      <div className="slider-title">
        <h2>{currentSlide.title}</h2>
      </div>

      {/* محدوده تصویر */}
      <div className="slider-image-wrapper">

        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="slider-image"
        />

        {/* دکمه مشاهده محصولات */}
        <button
          className="slider-action-button"
          type="button"
        >
          {currentSlide.buttonText}
        </button>

        {/* دکمه اسلاید قبلی */}
        {slides.length > 1 && (
          <>
            <button
              className="slider-arrow slider-arrow-right"
              onClick={goToPrevious}
              aria-label="اسلاید قبلی"
            >
              ❯
            </button>

            {/* دکمه اسلاید بعدی */}
            <button
              className="slider-arrow slider-arrow-left"
              onClick={goToNext}
              aria-label="اسلاید بعدی"
            >
              ❮
            </button>
          </>
        )}

      </div>

      {/* نشانگر اسلایدها */}
      {slides.length > 1 && (
        <div className="slider-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`slider-dot ${
                currentIndex === index ? "active" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`رفتن به اسلاید ${index + 1}`}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Slider;
