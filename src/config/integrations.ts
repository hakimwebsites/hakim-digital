/**
 * ============================================================================
 *  INTEGRATIONS: the one file where you connect the website to your tools
 * ============================================================================
 *
 *  Everything in this file is visible to anyone who opens your website.
 *  NEVER put API keys, passwords or tokens here. Keep those inside n8n,
 *  in the "Credentials" section.
 */

// ----------------------------------------------------------------------------
//  1. PROJECT INQUIRY FORM
// ----------------------------------------------------------------------------
//  Paste your n8n PRODUCTION webhook URL between the quotes on the next line.
//
//    Correct:  "https://your-n8n-address.com/webhook/project-inquiry"
//    Wrong:    "https://your-n8n-address.com/webhook-test/project-inquiry"
//              (that is the Test URL, it only works while you are listening
//              inside the n8n editor)
//
//  Until you replace the placeholder, the form tells visitors that it is not
//  connected yet. It never pretends that a message was sent.
export const N8N_WEBHOOK_URL = "http://localhost:5678/webhook-test/project-inquiry";

// ----------------------------------------------------------------------------
//  2. NEWSLETTER FORM (optional, in the footer)
// ----------------------------------------------------------------------------
//  Works exactly the same way, with its own n8n webhook.
//  Not using it? Set NEWSLETTER_ENABLED to false and the form disappears.
export const NEWSLETTER_ENABLED: boolean = false;
export const N8N_NEWSLETTER_WEBHOOK_URL = "PASTE_YOUR_NEWSLETTER_WEBHOOK_URL_HERE";

// ----------------------------------------------------------------------------
//  3. WHATSAPP
// ----------------------------------------------------------------------------
//  Your full number in international format, digits only.
//  No plus sign, no spaces, no leading zero after the country code.
//
//    Uganda example format:  "2567XXXXXXXX"
//    UAE example format:     "9715XXXXXXXX"
export const WHATSAPP_NUMBER = "971558311047";

//  The message that is already typed when a visitor opens the chat.
export const WHATSAPP_MESSAGE =
  "Hello Hakim Digital, I found your website and would like to discuss a project.";

// ----------------------------------------------------------------------------
//  4. ADVANCED (you can leave this alone)
// ----------------------------------------------------------------------------
//  How long to wait for n8n to answer before showing an error, in milliseconds.
export const REQUEST_TIMEOUT_MS = 20_000;
