/* TTR front-end. Add your Supabase URL and publishable/anon key below. */
const SUPABASE_URL = "https://mhooukhirqsfiixftcya.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_E1Oahaw209nc5V1ybjDPdQ_uMV4IpWL";
const CONFIGURED = !SUPABASE_URL.startsWith("YOUR_") && !SUPABASE_ANON_KEY.startsWith("YOUR_");
const db = CONFIGURED ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const translations = {
 fa:{
  orgName:"سازمان بین‌المللی ورزش",navHome:"خانه",navCountries:"کشورها",navAbout:"درباره TTR",adminLogin:"ورود مدیر",
  eyebrow:"مرجع رسمی اطلاعات کشورهای عضو",heroTitle:'جهانی از ملت‌ها،<br><em>یک زبان مشترک؛ ورزش</em>',heroText:"پایگاه اطلاعاتی TTR برای معرفی کشورها، وضعیت عضویت و ثبت تاریخچه و سوابق آن‌ها.",
  exploreCountries:"مشاهده کشورها",learnMore:"آشنایی با سازمان",registeredCountries:"کشور ثبت‌شده",memberCountries:"کشور عضو",continents:"قاره",
  directoryLabel:"COUNTRY DIRECTORY",countriesTitle:"کشورها",countriesDesc:"پرونده کشورها و اطلاعات ثبت‌شده در سامانه TTR",searchPlaceholder:"جست‌وجوی کشور...",allContinents:"همه قاره‌ها",allStatuses:"همه وضعیت‌ها",member:"عضو",observer:"ناظر",pending:"در انتظار",loading:"در حال بارگذاری اطلاعات...",emptyTitle:"کشوری پیدا نشد",emptyText:"عبارت جست‌وجو یا فیلترها را تغییر دهید.",
  aboutTitle:"درباره TTR",aboutText:"TTR یک سازمان ورزشی بین‌المللی خیالی است. این وب‌سایت به‌عنوان مرکز عمومی ثبت اطلاعات کشورها و سوابق تاریخی آن‌ها طراحی شده است.",footerText:"تمام حقوق محفوظ است.",
  adminTitle:"ورود مدیر",adminIntro:"برای مدیریت پرونده کشورها وارد حساب مدیر شوید.",email:"ایمیل",password:"رمز عبور",login:"ورود",adminPanel:"پنل مدیریت کشورها",adminPanelDesc:"از این بخش می‌توانید کشورها و سوابق آن‌ها را ثبت و ویرایش کنید.",addCountry:"＋ افزودن کشور",logout:"خروج",newCountry:"ثبت کشور جدید",
  nameFa:"نام فارسی",nameEn:"نام انگلیسی",isoCode:"کد کشور (ISO)",capital:"پایتخت",continent:"قاره",population:"جمعیت",status:"وضعیت عضویت",flagUrl:"نشانی تصویر پرچم (اختیاری)",historyFa:"تاریخچه و سوابق (فارسی)",historyEn:"History & records (English)",saveCountry:"ذخیره پرونده",cancel:"انصراف",
  noHistory:"برای این کشور هنوز تاریخچه‌ای ثبت نشده است.",edit:"ویرایش",delete:"حذف",confirmDelete:"از حذف این پرونده مطمئن هستید؟",loginError:"ورود ناموفق بود. ایمیل و رمز عبور را بررسی کنید.",saveError:"ذخیره اطلاعات انجام نشد.",saved:"اطلاعات با موفقیت ذخیره شد.",deleted:"پرونده حذف شد.",notConfigured:"اتصال دیتابیس هنوز تنظیم نشده است. ابتدا اطلاعات پروژه Supabase را در app.js وارد کنید.",loadError:"دریافت اطلاعات ناموفق بود.",noRecords:"هنوز کشوری ثبت نشده است.",updateCountry:"ویرایش پرونده کشور",capitalLabel:"پایتخت",populationLabel:"جمعیت",continentLabel:"قاره",statusLabel:"وضعیت عضویت",flagLabel:"پرچم",unknown:"ثبت نشده"
 },
 en:{
  orgName:"International Sports Organization",navHome:"Home",navCountries:"Countries",navAbout:"About TTR",adminLogin:"Admin login",
  eyebrow:"OFFICIAL COUNTRY INFORMATION DIRECTORY",heroTitle:'A world of nations,<br><em>one common language: sport</em>',heroText:"The TTR information registry for countries, membership status, history and official records.",
  exploreCountries:"Explore countries",learnMore:"About the organization",registeredCountries:"Registered countries",memberCountries:"Member countries",continents:"Continents",
  directoryLabel:"COUNTRY DIRECTORY",countriesTitle:"Countries",countriesDesc:"Country profiles and records registered in TTR",searchPlaceholder:"Search countries...",allContinents:"All continents",allStatuses:"All statuses",member:"Member",observer:"Observer",pending:"Pending",loading:"Loading records...",emptyTitle:"No countries found",emptyText:"Try changing your search or filters.",
  aboutTitle:"About TTR",aboutText:"TTR is a fictional international sports organization. This website serves as a public registry for country profiles and their historical records.",footerText:"All rights reserved.",
  adminTitle:"Admin login",adminIntro:"Sign in to manage country profiles.",email:"Email",password:"Password",login:"Sign in",adminPanel:"Country management",adminPanelDesc:"Create and edit country profiles and historical records.",addCountry:"＋ Add country",logout:"Sign out",newCountry:"Add a new country",
  nameFa:"Persian name",nameEn:"English name",isoCode:"Country code (ISO)",capital:"Capital",continent:"Continent",population:"Population",status:"Membership status",flagUrl:"Flag image URL (optional)",historyFa:"History & records (Persian)",historyEn:"History & records (English)",saveCountry:"Save profile",cancel:"Cancel",
  noHistory:"No history has been added for this country yet.",edit:"Edit",delete:"Delete",confirmDelete:"Are you sure you want to delete this profile?",loginError:"Sign-in failed. Check your email and password.",saveError:"Could not save the record.",saved:"Record saved successfully.",deleted:"Country profile deleted.",notConfigured:"Database is not configured yet. Add your Supabase project details in app.js first.",loadError:"Could not load country records.",noRecords:"No countries have been added yet.",updateCountry:"Edit country profile",capitalLabel:"Capital",populationLabel:"Population",continentLabel:"Continent",statusLabel:"Membership",flagLabel:"Flag",unknown:"Not provided"
 }
};
let language = localStorage.getItem("ttr-language") || "fa";
let countries = [];
let currentUser = null;
const $ = id => document.getElementById(id);
const t = key => translations[language][key] || key;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const continentNames = {Asia:{fa:"آسیا",en:"Asia"},Europe:{fa:"اروپا",en:"Europe"},Africa:{fa:"آفریقا",en:"Africa"},"North America":{fa:"آمریکای شمالی",en:"North America"},"South America":{fa:"آمریکای جنوبی",en:"South America"},Oceania:{fa:"اقیانوسیه",en:"Oceania"},Antarctica:{fa:"جنوبگان",en:"Antarctica"}};
const statusClass = s => s === "observer" ? "observer" : s === "pending" ? "pending" : "";
function statusName(s){return s==="observer"?t("observer"):s==="pending"?t("pending"):t("member")}
function countryName(c){return language==="fa"?(c.name_fa||c.name_en):(c.name_en||c.name_fa)}
function getFlag(c){
 if(c.flag_url) return `<img class="country-flag" src="${esc(c.flag_url)}" alt="" onerror="this.outerHTML='🌐'">`;
 const code=(c.iso_code||"").toUpperCase();
 if(/^[A-Z]{2}$/.test(code)) return String.fromCodePoint(...[...code].map(x=>127397+x.charCodeAt(0)));
 return "🌐";
}
function showToast(message){$("toast").textContent=message;$("toast").classList.remove("hidden");setTimeout(()=>$("toast").classList.add("hidden"),2800)}
function showNotice(message){$("notice").textContent=message;$("notice").classList.remove("hidden")}
function setLanguage(lang){
 language=lang;localStorage.setItem("ttr-language",lang);document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";document.body.dir=document.documentElement.dir;
 $("languageBtn").textContent=lang==="fa"?"EN":"فا";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
 renderCountries();renderAdminList();if(!$("countryModal").classList.contains("hidden")){const id=$("countryDetail").dataset.countryId;const c=countries.find(x=>String(x.id)===id);if(c)openCountry(c)}
}
async function loadCountries(){
 if(!db){countries=[];renderCountries();showNotice(t("notConfigured"));return}
 const {data,error}=await db.from("countries").select("*").order("name_en",{ascending:true});
 if(error){showNotice(t("loadError"));console.error(error);countries=[]}else countries=data||[];
 renderCountries();updateStats();populateContinentFilter();
}
function updateStats(){
 $("countryCount").textContent=countries.length;
 $("memberCount").textContent=countries.filter(c=>c.membership_status==="member").length;
 $("continentCount").textContent=new Set(countries.map(c=>c.continent).filter(Boolean)).size;
}
function populateContinentFilter(){
 const select=$("continentFilter"),value=select.value;
 const values=[...new Set(countries.map(c=>c.continent).filter(Boolean))].sort();
 select.innerHTML=`<option value="">${t("allContinents")}</option>`+values.map(v=>`<option value="${esc(v)}">${esc(continentNames[v]?.[language]||v)}</option>`).join("");
 select.value=value;
}
function renderCountries(){
 const q=$("searchInput").value.trim().toLowerCase(),cont=$("continentFilter").value,status=$("statusFilter").value;
 const filtered=countries.filter(c=>(!q||[c.name_fa,c.name_en,c.iso_code,c.capital].some(v=>String(v||"").toLowerCase().includes(q)))&&(!cont||c.continent===cont)&&(!status||c.membership_status===status));
 $("countryGrid").innerHTML=filtered.map(c=>`<article class="country-card" data-id="${esc(c.id)}" tabindex="0" role="button"><div class="country-card-top"><span class="country-flag-wrap">${getFlag(c)}</span></div><div class="country-card-body"><h3>${esc(countryName(c))}</h3><div class="country-en" dir="ltr">${esc(c.name_en||"")}</div><div class="card-meta"><span>${esc(continentNames[c.continent]?.[language]||c.continent||t("unknown"))}</span><span class="status ${statusClass(c.membership_status)}">${statusName(c.membership_status)}</span></div></div></article>`).join("");
 $("emptyState").classList.toggle("hidden",filtered.length!==0);
 $("countryGrid").classList.toggle("hidden",filtered.length===0);
 $("countryGrid").querySelectorAll(".country-card").forEach(card=>{const open=()=>{const c=countries.find(x=>String(x.id)===card.dataset.id);if(c)openCountry(c)};card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}})});
 if(!filtered.length&&countries.length===0)$("emptyState").querySelector("p").textContent=t("noRecords");
}
function openCountry(c){
 const title=countryName(c),continent=continentNames[c.continent]?.[language]||c.continent||t("unknown");
 $("countryDetail").dataset.countryId=String(c.id);
 $("countryDetail").innerHTML=`<div class="detail-hero"><span class="detail-flag">${getFlag(c)}</span><div><h2 id="modalCountryName">${esc(title)}</h2><small dir="ltr">${esc(c.name_en||"")}</small></div><span class="status detail-status ${statusClass(c.membership_status)}">${statusName(c.membership_status)}</span></div>
 <div class="detail-grid"><div class="detail-field"><small>${t("isoCode")}</small><b dir="ltr">${esc(c.iso_code||t("unknown"))}</b></div><div class="detail-field"><small>${t("capitalLabel")}</small><b>${esc(c.capital||t("unknown"))}</b></div><div class="detail-field"><small>${t("continentLabel")}</small><b>${esc(continent)}</b></div><div class="detail-field"><small>${t("populationLabel")}</small><b>${c.population?Number(c.population).toLocaleString(language==="fa"?"fa-IR":"en-US"):t("unknown")}</b></div></div>
 <div class="history-block"><h3>${language==="fa"?"تاریخچه و سوابق":"History & records"}</h3><p>${esc(language==="fa"?(c.history_fa||t("noHistory")):(c.history_en||t("noHistory")))}</p></div>`;
 $("countryModal").classList.remove("hidden");
}
function openModal(id){$(id).classList.remove("hidden");document.body.style.overflow="hidden"}
function closeModal(id){$(id).classList.add("hidden");if($("countryModal").classList.contains("hidden")&&$("adminModal").classList.contains("hidden"))document.body.style.overflow=""}
function renderAdminList(){
 if(!currentUser)return;
 $("adminCountryList").innerHTML=countries.map(c=>`<div class="admin-row"><div><b>${esc(countryName(c))}</b><small dir="ltr">${esc(c.name_en||"")}</small></div><div class="row-actions"><button class="small-btn" data-edit="${esc(c.id)}">${t("edit")}</button><button class="small-btn danger" data-delete="${esc(c.id)}">${t("delete")}</button></div></div>`).join("")||`<p class="muted">${t("noRecords")}</p>`;
 $("adminCountryList").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editCountry(b.dataset.edit));
 $("adminCountryList").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteCountry(b.dataset.delete));
}
function showAdminView(view){
 ["adminLoginView","adminDashboard","countryFormView"].forEach(id=>$(id).classList.toggle("hidden",id!==view));
}
async function openAdmin(){
 openModal("adminModal");
 if(!db){$("loginMessage").textContent=t("notConfigured");return}
 const {data:{session}}=await db.auth.getSession();currentUser=session?.user||null;
 showAdminView(currentUser?"adminDashboard":"adminLoginView");renderAdminList();
}
function resetCountryForm(){
 $("countryForm").reset();$("recordId").value="";$("countryFormTitle").textContent=t("newCountry");$("countryFormMessage").textContent="";
}
function editCountry(id){
 const c=countries.find(x=>String(x.id)===String(id));if(!c)return;
 $("recordId").value=c.id;$("nameFa").value=c.name_fa||"";$("nameEn").value=c.name_en||"";$("isoCode").value=c.iso_code||"";
 $("capital").value=c.capital||"";$("continent").value=c.continent||"";$("population").value=c.population||"";
 $("membershipStatus").value=c.membership_status||"member";$("flagUrl").value=c.flag_url||"";
 $("historyFa").value=c.history_fa||"";$("historyEn").value=c.history_en||"";
 $("countryFormTitle").textContent=t("updateCountry");$("countryFormMessage").textContent="";showAdminView("countryFormView");
}
async function deleteCountry(id){
 if(!confirm(t("confirmDelete")))return;
 const {error}=await db.from("countries").delete().eq("id",id);
 if(error){showToast(error.message);return}
 await loadCountries();renderAdminList();showToast(t("deleted"));
}
async function handleLogin(e){
 e.preventDefault();$("loginMessage").textContent="";
 const {data,error}=await db.auth.signInWithPassword({email:$("adminEmail").value,password:$("adminPassword").value});
 if(error){$("loginMessage").textContent=t("loginError");return}
 currentUser=data.user;showAdminView("adminDashboard");await loadCountries();renderAdminList();
}
async function handleSaveCountry(e){
 e.preventDefault();$("countryFormMessage").textContent="";
 const payload={name_fa:$("nameFa").value.trim(),name_en:$("nameEn").value.trim(),iso_code:$("isoCode").value.trim().toUpperCase()||null,capital:$("capital").value.trim()||null,continent:$("continent").value||null,population:$("population").value?Number($("population").value):null,membership_status:$("membershipStatus").value,flag_url:$("flagUrl").value.trim()||null,history_fa:$("historyFa").value.trim()||null,history_en:$("historyEn").value.trim()||null,updated_at:new Date().toISOString()};
 const id=$("recordId").value;
 const query=id?db.from("countries").update(payload).eq("id",id):db.from("countries").insert(payload);
 const {error}=await query;
 if(error){$("countryFormMessage").textContent=error.message||t("saveError");return}
 await loadCountries();renderAdminList();showAdminView("adminDashboard");showToast(t("saved"));resetCountryForm();
}
function init(){
 $("year").textContent=new Date().getFullYear();setLanguage(language);
 $("languageBtn").onclick=()=>setLanguage(language==="fa"?"en":"fa");
 $("searchInput").addEventListener("input",renderCountries);$("continentFilter").onchange=renderCountries;$("statusFilter").onchange=renderCountries;
 $("adminOpenBtn").onclick=openAdmin;$("loginForm").onsubmit=handleLogin;$("countryForm").onsubmit=handleSaveCountry;
 $("addCountryBtn").onclick=()=>{resetCountryForm();showAdminView("countryFormView")};
 $("cancelCountryForm").onclick=()=>{resetCountryForm();showAdminView("adminDashboard")};
 $("logoutBtn").onclick=async()=>{await db.auth.signOut();currentUser=null;showAdminView("adminLoginView");$("loginForm").reset()};
 document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",()=>closeModal(el.dataset.close==="country"?"countryModal":"adminModal")));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal("countryModal");closeModal("adminModal")}});
 if(db){db.auth.onAuthStateChange((_event,session)=>{currentUser=session?.user||null})}
 loadCountries();
}
document.addEventListener("DOMContentLoaded",init);
