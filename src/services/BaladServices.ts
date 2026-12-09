import { baladConfig } from "../config/baladConfig";

export const baladIsready=():boolean=>{
    return Boolean(baladConfig.apikey && baladConfig.baseUrl)
}



// این سرویس پس از دریافت مستندات رسمی بلد تکمیل می‌شود.
// متدهای موردنیاز:
// 1. جست‌وجوی آدرس (Geocoding)
// 2. تبدیل مختصات به آدرس (Reverse Geocoding)
// 3. جست‌وجوی مکان‌ها
// 4. دریافت اطلاعات محدوده جغرافیایی