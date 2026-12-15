import { SidebarUser } from "@/components/sidebar";
import { env } from "@/env";
import { clsx, type ClassValue } from "clsx";
import {
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import { twMerge } from "tailwind-merge";

/**
 *
 * @param inputs
 * @returns
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 *
 * @param file
 * @returns
 */
export const getCharacter = (file: number): string =>
  String.fromCharCode(file + 96);

/**
 * Utility function to capitalize the first letter of a string.
 * @param str - The string to capitalize.
 * @returns A string with the first letter capitalized.
 */
export function capitalizeFirstLetter(str: string): string {
  if (!str) return str; // Handle empty or null strings
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Utility function that turns a word slug into a proper noun phrase.
 * It replaces hyphens and underscores with spaces and capitalizes the first letter of each word.
 * @param slug - The slug string to convert.
 * @returns A properly formatted noun phrase.
 */
export function unslugify(slug: string): string {
  return slug
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/** Utility function to slugify a given text.
 * It converts the text to lowercase, trims whitespace, replaces spaces with hyphens,
 * removes non-word characters, and collapses multiple hyphens into a single hyphen.
 * @param text - The text to slugify.
 * @returns A slugified version of the text.
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

/**
 * Utility function to get a list of valid email domains.
 * This can be used for validating email addresses or suggesting domains.
 * @returns An array of strings containing valid email domains.
 */
export function getValidDomains() {
  const domains = ["gmail.com", "yahoo.com", "outlook.com", "icloud.com"];

  if (env.NODE_ENV === "development") domains.push("example.com");

  return domains;
}

/**
 * Utility function to normalize names by trimming whitespace,
 * removing special characters, and capitalizing the first letter of each word.
 * @param name - The name to normalize.
 * @returns A string containing the normalized name.
 */
export function normalizeName(name: string) {
  return name
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[^a-zA-Z\s]/g, "")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Utility function to get the display name of a user.
 * If the user's name is available, it returns that; otherwise, it derives a name from the email.
 * @param user - The user object containing name and email properties.
 * @returns A string containing the display name of the user.
 */
export function getDisplayName(user: SidebarUser): string {
  return user.name || normalizeName(getNameFromEmail(user.email));
}

/**
 * Extracts the name part from an email address.
 * @param email - The email address to extract the name from.
 * @returns The extracted name.
 */
export function getNameFromEmail(email: string): string {
  const namePart = email.split("@")[0];
  return normalizeName(namePart.replace(/[._]/g, " "));
}

/**
 * Extract an image key from an image URL
 * @param src string representing the URL of the image
 * @returns Image Key of an image
 */
export function getImageKey(src: string) {
  return src.substring(src.lastIndexOf("/") + 1);
}

/**
 * Cleans a URL by trimming whitespace and returning null if empty.
 * @param url string | undefined - The URL to be cleaned
 * @returns The cleaned URL or null if empty
 */
export function cleanUrlValue(url: string | undefined): string | null {
  return url && url.trim() !== "" ? url : null;
}

/**
 * Gets a random child of an array of type any
 * @param array
 * @returns a random child
 */
export function getRandomChild<T>(array: T[]): T | undefined {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

/**
 * Utility function to get the default profile image URL.
 * @param email - Optional email to generate a unique avatar URL.
 * @returns A string containing the default profile image URL.
 */
export function defaultProfileImage({ email }: { email?: string }): string {
  return email
    ? `https://avatar.vercel.sh/${email}`
    : "https://6tzeyhmmyh.ufs.sh/f/0tp8Nw6atwboAzXu9bZ8GztK9FMVdS4RhTwQHB6CZ2mlEaNO";
}

/**
 * Utility function to get the first name from a full name.
 * @param name - The full name from which to extract the first name.
 * @returns A string containing the first name.
 */
export function getFirstName(name: string): string {
  return name.split(" ")[0];
}

/**
 * Utility function to get initials from a name.
 * This is useful for generating avatar initials or similar use cases.
 * @param name - The full name from which to extract initials.
 * @returns A string containing the initials of the name.
 */
export function getInitials(name: string): string {
  const names = name.split(" ");
  if (names.length === 0) return "";
  if (names.length === 1) return names[0]?.charAt(0).toUpperCase() ?? "";
  return (
    (names[0]?.charAt(0).toUpperCase() ?? "") +
    (names[names.length - 1]?.charAt(0).toUpperCase() ?? "")
  );
}

/**
 *
 * @param dateString
 * @returns
 */
export function formatDate(dateString: Date | string) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const DEFAULT_COUNTRY: CountryCode = "KE";

/**
 * Normalizes a phone number string.
 * @param input The phone number string to normalize.
 * @param country The country code for the phone number.
 * @returns The normalized phone number or null if invalid.
 */
export function normalizePhone(
  input: string,
  country: CountryCode = DEFAULT_COUNTRY,
): string | null {
  const parsed = parsePhoneNumberFromString(input.trim(), country);
  return parsed?.isValid() ? parsed.number : null;
}
