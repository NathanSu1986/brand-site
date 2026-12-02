"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  submitContact,
  type ContactFormState,
} from "@/app/[locale]/contact/actions";
import {
  budgets,
  contactFields,
  inquiryTypes,
  type ContactField,
} from "@/lib/validations/contact";
import { LAST_PAGE_KEY } from "@/components/SourcePageTracker";

const initialState: ContactFormState = { status: "idle", attempt: 0 };

// 讀取「來源頁面」：伺服器上沒有 sessionStorage，先回傳空字串
const noopSubscribe = () => () => {};
function readLastPage() {
  try {
    return sessionStorage.getItem(LAST_PAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

const inputClass =
  "mt-2 block w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-foreground focus-visible:border-accent aria-[invalid=true]:border-red-400";

// 追蹤碼的「複製」按鈕
function CopyButton({ text }: { text: string }) {
  const t = useTranslations("Contact.form.success");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 瀏覽器不允許存取剪貼簿時略過，訪客仍可自行選取文字複製
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:border-accent"
    >
      {copied ? t("copied") : t("copy")}
      <span aria-live="polite" className="sr-only">
        {copied ? t("copiedAnnouncement") : ""}
      </span>
    </button>
  );
}

// 聯絡表單（規格 §3）
export default function ContactForm() {
  const t = useTranslations("Contact.form");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const sourcePage = useSyncExternalStore(noopSubscribe, readLastPage, () => "");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // 送出後把焦點移到結果訊息，螢幕閱讀器與鍵盤使用者都能馬上知道結果
  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="card p-10 text-center"
      >
        <p className="font-display text-2xl font-semibold">
          {t("success.title")}
        </p>
        <p className="mt-3 text-muted">{t("success.body")}</p>
        {state.trackingCode && (
          <div className="mx-auto mt-8 max-w-sm rounded-xl border border-border bg-background/60 p-6">
            <p className="font-mono text-xs tracking-widest text-accent uppercase">
              {t("success.trackingLabel")}
            </p>
            <p className="mt-3 font-mono text-3xl font-semibold tracking-wider select-all">
              {state.trackingCode}
            </p>
            <div className="mt-4">
              <CopyButton text={state.trackingCode} />
            </div>
            <p className="mt-4 text-sm text-muted">
              {t("success.trackingHint")}
            </p>
          </div>
        )}
        <Link href="/" className="btn-secondary mt-8">
          {t("success.backHome")}
        </Link>
      </div>
    );
  }

  const values = state.values;
  const fieldErrors = state.fieldErrors ?? {};
  const errorFields = contactFields.filter((f) => fieldErrors[f]);

  // 欄位共用的無障礙屬性：錯誤時標示 aria-invalid，並連到錯誤說明
  const a11y = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    "aria-invalid": fieldErrors[field] ? true : undefined,
    "aria-describedby": fieldErrors[field] ? `contact-${field}-error` : undefined,
  });

  const fieldError = (field: ContactField) =>
    fieldErrors[field] ? (
      <p id={`contact-${field}-error`} className="mt-2 text-sm text-red-300">
        {t(`errors.${field}`)}
      </p>
    ) : null;

  const label = (field: Exclude<ContactField, "privacyConsent">, required: boolean) => (
    <label htmlFor={`contact-${field}`} className="text-sm font-medium">
      {t(`fields.${field}`)}
      <span className={required ? "ml-2 text-accent" : "ml-2 text-muted"}>
        {required ? t("required") : t("optional")}
      </span>
    </label>
  );

  return (
    // key：每次送出後重新建立表單，讓失敗時回傳的內容成為各欄位的預設值
    <form
      key={state.attempt}
      action={formAction}
      noValidate
      className="space-y-6 rounded-2xl border border-border bg-surface/80 p-6 sm:p-10"
    >
      {state.status === "error" && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-lg border border-red-400/60 bg-red-400/10 p-4 text-sm text-red-200"
        >
          {state.error === "invalid" ? (
            <>
              <p className="font-medium">{t("errors.summary")}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {errorFields.map((f) => (
                  <li key={f}>
                    <a href={`#contact-${f}`} className="underline">
                      {t(`errors.${f}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>{t(`errors.${state.error ?? "server"}`)}</p>
          )}
        </div>
      )}

      {/* 系統自動帶入：語系、來源頁面 */}
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="sourcePage" value={sourcePage} />

      {/* honeypot：真人看不到、也不會用 Tab 跳到；機器人自動填寫就會被丟棄 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">{t("honeypot")}</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          {label("name", true)}
          <input
            {...a11y("name")}
            type="text"
            required
            maxLength={50}
            autoComplete="name"
            defaultValue={values?.name}
            className={inputClass}
          />
          {fieldError("name")}
        </div>
        <div>
          {label("company", false)}
          <input
            {...a11y("company")}
            type="text"
            maxLength={100}
            autoComplete="organization"
            defaultValue={values?.company}
            className={inputClass}
          />
          {fieldError("company")}
        </div>
        <div>
          {label("email", true)}
          <input
            {...a11y("email")}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            defaultValue={values?.email}
            className={inputClass}
          />
          {fieldError("email")}
        </div>
        <div>
          {label("phone", false)}
          <input
            {...a11y("phone")}
            type="tel"
            maxLength={20}
            autoComplete="tel"
            defaultValue={values?.phone}
            className={inputClass}
          />
          {fieldError("phone")}
        </div>
        <div>
          {label("inquiryType", true)}
          <select
            {...a11y("inquiryType")}
            required
            defaultValue={values?.inquiryType ?? ""}
            className={inputClass}
          >
            <option value="" disabled>
              {t("selectPlaceholder")}
            </option>
            {inquiryTypes.map((v) => (
              <option key={v} value={v}>
                {t(`inquiryTypes.${v}`)}
              </option>
            ))}
          </select>
          {fieldError("inquiryType")}
        </div>
        <div>
          {label("budget", false)}
          <select
            {...a11y("budget")}
            defaultValue={values?.budget ?? ""}
            className={inputClass}
          >
            <option value="">{t("selectPlaceholder")}</option>
            {budgets.map((v) => (
              <option key={v} value={v}>
                {t(`budgets.${v}`)}
              </option>
            ))}
          </select>
          {fieldError("budget")}
        </div>
      </div>

      <div>
        {label("message", true)}
        <p id="contact-message-hint" className="mt-1 text-xs text-muted">
          {t("messageHint")}
        </p>
        <textarea
          {...a11y("message")}
          aria-describedby={
            fieldErrors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          defaultValue={values?.message}
          className={inputClass}
        />
        {fieldError("message")}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            {...a11y("privacyConsent")}
            type="checkbox"
            required
            defaultChecked={values?.privacyConsent === "on"}
            className="mt-1 size-4 shrink-0 accent-accent"
          />
          <label htmlFor="contact-privacyConsent" className="text-sm">
            {t.rich("privacyConsent", {
              link: (chunks) => (
                <Link
                  href="/privacy"
                  target="_blank"
                  rel="noopener"
                  className="text-accent underline underline-offset-4"
                >
                  {chunks}
                  <span className="sr-only">{t("opensInNewTab")}</span>
                </Link>
              ),
            })}
            <span className="ml-2 text-accent">{t("required")}</span>
          </label>
        </div>
        {fieldError("privacyConsent")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {pending ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
