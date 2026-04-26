export enum Directions {
  RTL = "rtl",
  LTR = "ltr",
}

export enum Languages {
  ENGLISH = "en",
  ARABIC = "ar",
}

// if component contain sub pages it consider as Route
// if component is a page it consider as Page
export enum Routes {
  ROOT = "/",
  MENU = "menu",
  ABOUT = "about",
  CONTACT = "contact",
  AUTH = "auth",
  CART = "cart",
  PROFILE = "profile",
  ADMIN = "admin",
  DASHBOARD = "dashboard",
}

export enum Pages {
  LOGIN = "signin",
  REGISTER = "signup",
  FORGOT_PASSWORD = "forgot-password",
  VERIFY = "verify",
  VERIFY_EMAIL = "verify-email",
  CATEGORIES = "categories",
  MENU_ITEMS = "preview-items",
  CUSTOMIZE = "customize",
  QR_CODE = "qr-code",
  SETTINGS = "settings",
  RESTAURANTS = "restaurants",
  USERS = "users",
  ORDERS = "orders",
  NEW = "new",
  EDIT = "edit",
}

export enum InputTypes {
  TEXT = "text",
  EMAIL = "email",
  PASSWORD = "password",
  NUMBER = "number",
  DATE = "date",
  TIME = "time",
  DATE_TIME_LOCAL = "datetime-local",
  CHECKBOX = "checkbox",
  RADIO = "radio",
  SELECT = "select",
  TEXTAREA = "textarea",
  FILE = "file",
  IMAGE = "image",
  COLOR = "color",
  RANGE = "range",
  TEL = "tel",
  URL = "url",
  SEARCH = "search",
  MONTH = "month",
  WEEK = "week",
  HIDDEN = "hidden",
  MULTI_SELECT = "multi select",
}

export enum Navigate {
  NEXT = "next",
  PREV = "prev",
}

export enum Responses {
  SUCCESS = "success",
  ERROR = "error",
  WARNING = "warning",
  INFO = "info",
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

export enum SortBy {
  CREATED_AT = "createdAt",
  UPDATED_AT = "updatedAt",
  NAME = "name",
  EMAIL = "email",
  PHONE = "phone",
  STATUS = "status",
  START_DATE = "startDate",
  END_DATE = "endDate",
  SORT_ORDER = "sortOrder",
}

export enum AuthMessages {
  LOGIN_SUCCESS = "Login successfully",
  LOGOUT_SUCCESS = "Logout successfully",
  REGISTER_SUCCESS = "Register successfully",
  FORGET_PASSWORD_SUCCESS = "Forget password successfully",
  RESET_PASSWORD_SUCCESS = "Reset password successfully",
}

export enum Methods {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

export enum Environments {
  PROD = "production",
  DEV = "development",
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

export enum SubscriptionStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  TRIAL = "TRIAL",
  EXPIRED = "EXPIRED",
  CANCELLED = "CANCELLED",
}

export enum MenuItemStatus {
  ACTIVE = "ACTIVE",
  HIDDEN = "HIDDEN",
  OUT_OF_STOCK = "OUT_OF_STOCK",
}

export enum DisplayMode {
  GRID = "GRID",
  LIST = "LIST",
  COMPACT = "COMPACT",
}

export enum FontFamily {
  CAIRO = "Cairo",
  TAJAWAL = "Tajawal",
  ALMARAI = "Almarai",
  ROBOTO = "Roboto",
  INTER = "Inter",
}

export enum ContactLinkType {
  WHATSAPP = "WHATSAPP",
  INSTAGRAM = "INSTAGRAM",
  FACEBOOK = "FACEBOOK",
  TWITTER = "TWITTER",
  WEBSITE = "WEBSITE",
  PHONE = "PHONE",
  EMAIL = "EMAIL",
}

