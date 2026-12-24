# Hakim Digital website: setup guide

This guide takes you from "the website is on my computer" to "inquiries from my live website arrive in n8n". You don't need any integration experience.

**What happens when someone sends an inquiry**

```
Visitor fills in the form  →  website sends the answers to a web address  →  n8n receives them  →  n8n replies "received"  →  visitor sees a thank-you message
```

That web address is called a **webhook URL**. n8n gives it to you, and you paste it into one file. That is the whole integration.

**Contents**

- [Before you start: run the website on your computer](#before-you-start-run-the-website-on-your-computer)
- [1. Which file holds the webhook URL](#1-which-file-holds-the-webhook-url)
- [2. The exact line to paste it on](#2-the-exact-line-to-paste-it-on)
- [3. Create a production webhook in n8n](#3-create-a-production-webhook-in-n8n)
- [4. Configure the Webhook node](#4-configure-the-webhook-node)
- [5. Allow your website to call n8n (CORS)](#5-allow-your-website-to-call-n8n-cors)
- [6. Test the form on your computer](#6-test-the-form-on-your-computer)
- [7. Test success and failure](#7-test-success-and-failure)
- [8. Put the website on GitHub Pages](#8-put-the-website-on-github-pages)
- [9. Test the live website](#9-test-the-live-website)
- [If something doesn't work](#if-something-doesnt-work)
- [Changing prices, projects and contact details](#changing-prices-projects-and-contact-details)

---

## Before you start: run the website on your computer

1. Install **Node.js** (the LTS version) from [nodejs.org](https://nodejs.org). It must be version 22.12 or newer.
2. Install a code editor such as [Visual Studio Code](https://code.visualstudio.com).
3. In Visual Studio Code, choose **File > Open Folder** and open the `hakim-digital` folder. Pick the folder that directly contains `package.json`, not the folder above it.
4. Choose **Terminal > New Terminal** and run these two commands, one at a time:

```bash
npm install
npm run dev
```

5. Open **http://localhost:5173** in your browser.

Leave that terminal running while you work. The page refreshes by itself when you save a file. To stop it, press `Ctrl + C`.

To see what is still left to set up, open a second terminal and run:

```bash
npm run check
```

It lists every setting that still has a placeholder, with the file and line number.

---

## 1. Which file holds the webhook URL

```
src/config/integrations.ts
```

This one file holds the inquiry form address, the newsletter address and your WhatsApp number.

> **Everything in this file is public.** Anyone can read it through their browser. A webhook URL is fine here. API keys, passwords and tokens are not: keep those inside n8n, under **Credentials**.

## 2. The exact line to paste it on

Open `src/config/integrations.ts` and go to **line 23**:

```ts
export const N8N_WEBHOOK_URL = "PASTE_YOUR_N8N_WEBHOOK_URL_HERE";
```

Replace only the text between the quotes. Keep the quotes and the semicolon:

```ts
export const N8N_WEBHOOK_URL = "https://your-n8n-address.com/webhook/project-inquiry";
```

Save the file. You will get the real address in the next step.

Two more settings in the same file:

| Line | Setting | What to put there |
| --- | --- | --- |
| 31 | `N8N_NEWSLETTER_WEBHOOK_URL` | The address of a second workflow, for the email sign-up in the footer. Not using it? Set `NEWSLETTER_ENABLED` on line 30 to `false` and the form disappears. |
| 41 | `WHATSAPP_NUMBER` | Your number with country code, digits only: no `+`, no spaces. Format: `"2567XXXXXXXX"` or `"9715XXXXXXXX"`. |

---

## 3. Create a production webhook in n8n

You need an n8n that is reachable from the internet with an address starting with `https://`. The easiest option is [n8n Cloud](https://n8n.io). If you host it yourself, use the [official Docker setup](https://docs.n8n.io/deploy/host-n8n).

**A ready-made workflow is included**, so you don't have to build one:

1. In n8n, create a new workflow.
2. Open the **three-dot menu** at the top right and choose **Import from File**.
3. Pick `n8n/project-inquiry-workflow.json` from this project.
4. You should see these nodes:

```
Website form  →  Has required details?  →  Tidy the fields  →  Reply: received
                          └──────────────→  Reply: refused
```

5. Double-click **Website form**. This is the Webhook node.
6. At the top, under **Webhook URLs**, click the **Production URL** tab and copy the address.
7. Close the node and click **Publish** at the top right, then confirm. Older n8n versions have an **Active** switch instead: turn it on.
8. Paste the address on line 23 of `src/config/integrations.ts` ([step 2](#2-the-exact-line-to-paste-it-on)).

**Test URL or Production URL?** This is the most common mistake.

| | Test URL | Production URL |
| --- | --- | --- |
| Contains | `/webhook-test/` | `/webhook/` |
| Works | Only while you are listening in the n8n editor | All the time, once the workflow is published |
| Use it on the website? | No | **Yes** |

> **Every time you change the workflow, click Publish again.** Until you do, the website keeps using the old version.

For the newsletter form, repeat these steps with `n8n/newsletter-workflow.json` and paste that address on line 31.

---

## 4. Configure the Webhook node

If you imported the workflow, this is already set. Check it, or use it to build your own:

| Setting in the Webhook node | Value |
| --- | --- |
| HTTP Method | `POST` |
| Path | `project-inquiry` |
| Authentication | `None` |
| Respond | `Using 'Respond to Webhook' Node` |
| Options > Allowed Origins (CORS) | See [step 5](#5-allow-your-website-to-call-n8n-cors) |

**Why no authentication?** A password on the website would be visible to everyone, so it would protect nothing. The form has a hidden spam trap instead, and the workflow refuses submissions that have no name or valid email.

**What the website expects back.** The **Respond to Webhook** node ("Reply: received") answers with this JSON and response code `200`:

```json
{ "success": true }
```

Any answer with an error code, or with `"success": false`, makes the website show an error and keep the visitor's answers.

**What the website sends.** n8n shows these fields under `body`:

```json
{
  "formType": "project-inquiry",
  "submissionId": "a unique ID, the same if the visitor tries again",
  "submittedAt": "2026-01-15T09:30:00.000Z",
  "fullName": "Example Name",
  "businessName": "Example Business",
  "email": "name@example.com",
  "whatsapp": "+971 50 000 0000",
  "country": "United Arab Emirates",
  "service": "AI Automation",
  "package": "Business Automation",
  "budget": "$500–$1,000",
  "description": "What the visitor wrote",
  "preferredContact": "Email",
  "pageUrl": "The page the form was sent from"
}
```

`package` is empty unless the visitor clicked **Get a Quote** under a price.

### Save or forward the inquiries

The included workflow receives inquiries, but it **does not store or email them anywhere yet**. You can read them in n8n under **Executions**. To send them somewhere useful, add a node **between "Tidy the fields" and "Reply: received"**. In that position, the visitor only sees "sent" once the inquiry is really saved.

- **Google Sheets:** use the operation **Append Row**. Under **Options**, set **Cell Format** to **Let n8n format**. Otherwise Google reads a phone number starting with `+` as a formula and shows `#ERROR!`.
- **Email:** add a **Gmail** or **Send Email** node addressed to yourself.
- **AI steps:** put these **after** "Reply: received". They can be slow, and the website stops waiting after 20 seconds.

---

## 5. Allow your website to call n8n (CORS)

Browsers block a website from calling another address unless that address allows it. This rule is called **CORS**. You give permission in n8n, not on the website.

1. Open the Webhook node ("Website form").
2. Under **Options**, find **Allowed Origins (CORS)**. If it isn't there, click **Add option**.
3. Enter your addresses with a comma between them, replacing `YOUR-USERNAME` with your GitHub username **in small letters**:

```
http://localhost:5173,https://YOUR-USERNAME.github.io
```

4. Click **Publish** again.

Only the first part of the address belongs here:

| | Example |
| --- | --- |
| Correct | `https://hakim.github.io` |
| Wrong: includes the page | `https://hakim.github.io/hakim-digital` |
| Wrong: slash at the end | `https://hakim.github.io/` |
| Wrong: missing `https://` | `hakim.github.io` |

If you use your own domain later, add it too, for example `https://yourdomain.com`. The versions with and without `www` count as different addresses.

> CORS only controls which **websites** can call the webhook from a browser. It is not a password.

---

## 6. Test the form on your computer

### First, without n8n

The project includes a small practice server that behaves like n8n.

1. Keep `npm run dev` running. In a **second terminal**, run:

```bash
npm run mock:n8n
```

2. Temporarily put this on line 23 of `src/config/integrations.ts` and save:

```ts
export const N8N_WEBHOOK_URL = "http://localhost:8787/webhook/project-inquiry";
```

3. Open http://localhost:5173, fill in the form and click **Send inquiry**.
4. You should see a thank-you message on the website, and the answers in the second terminal.

### Then, with your real n8n

1. Replace line 23 with your **Production URL** and save.
2. Send the form again from http://localhost:5173. Use exactly that address: `http://127.0.0.1:5173` counts as a different website.
3. In n8n, open the workflow's **Executions** tab. Your inquiry should be there. Production submissions appear in that tab, not on the canvas.

---

## 7. Test success and failure

**Success.** After a real submission you should see:

- the button changes while the form is sending, and clicking it again does nothing
- the message "Thank you, (name). Your inquiry has been sent."
- one new entry in n8n under **Executions**
- an empty form after you click **Send another inquiry**

**Mistakes by the visitor.** Send the form empty, then with the email `test@`. Each problem is shown next to its field, and nothing is sent.

**Failure.** With the practice server running, add one of these to the end of the address on line 23, save, and send the form:

| Address | What it imitates | What the visitor sees |
| --- | --- | --- |
| `http://localhost:8787/webhook/project-inquiry?case=error` | A step in the workflow failed | "Your inquiry wasn't sent" |
| `…?case=refused` | n8n refused the inquiry | "Your inquiry wasn't accepted" |
| `…?case=missing` | The workflow isn't published | "Your inquiry wasn't sent" |
| `…?case=cors` | Your website isn't in Allowed Origins | "Your inquiry wasn't sent" |
| `…?case=slow` | n8n takes too long (wait 20 seconds) | "We didn't get a confirmation" |

The visitor's answers must still be in the form each time. On your own computer you also see a line starting with **"Only you see this"** that explains what to fix. Visitors to the live website never see it.

You can also test with real n8n: click **Unpublish**, send the form, check that you get an error, then publish again.

**When you finish, put your real Production URL back on line 23** and run `npm run check`.

---

## 8. Put the website on GitHub Pages

GitHub builds and publishes the website for you. The file `.github/workflows/deploy.yml` does the work, and it sets the website's base path automatically, so there is nothing to edit.

### Create the repository

1. Create a free account at [github.com](https://github.com).
2. Click **+ > New repository** and name it, for example, `hakim-digital`.
3. Choose **Public**. GitHub Pages needs a paid plan for private repositories.
4. Leave the options for README, .gitignore and license off, and click **Create repository**.

### Upload the project

Install [Git](https://git-scm.com/downloads), then run these commands in the terminal, inside the `hakim-digital` folder. Replace `YOUR-USERNAME` and, if needed, the repository name:

```bash
git init
git add .
git commit -m "Hakim Digital website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/hakim-digital.git
git push -u origin main
```

If Git asks who you are, run these once and then repeat the `git commit` line and the lines after it:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Check on GitHub that you can see a folder called `.github`. Without it, nothing is published. Some computers hide folders that start with a dot, so they are easy to miss when copying files by hand.

### Turn on GitHub Pages

1. In your repository, open **Settings > Pages**.
2. Under **Build and deployment > Source**, choose **GitHub Actions**.
3. Open the **Actions** tab, choose **Deploy to GitHub Pages**, and click **Run workflow**.
4. Wait for the green tick. A red cross on the very first run is normal: it started before you turned Pages on.

Your website is now at:

```
https://YOUR-USERNAME.github.io/hakim-digital/
```

### Update the website later

Every push publishes a new version:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

---

## 9. Test the live website

1. Run `npm run check` on your computer. Every line should say `OK`. If you just changed something, push it and wait for the green tick under **Actions**.
2. Check in n8n that the workflow is **published** and that **Allowed Origins (CORS)** contains `https://YOUR-USERNAME.github.io`.
3. Open your live website in a private window, so you don't see an old saved copy.
4. Click **Get a Quote** under a package. The form should open with the right service selected.
5. Send a real inquiry using your own email address.
6. Check that you see the thank-you message **and** that the inquiry is in n8n under **Executions** (and in your sheet or inbox, if you added one).
7. Click the green WhatsApp button. It should open a chat with your number and a message already typed.
8. Repeat steps 4 to 7 on your phone, using mobile data instead of Wi-Fi.

---

## If something doesn't work

**First step:** run the website on your computer with your real webhook URL and send the form. The "Only you see this" line tells you what to check.

Browsers give the same vague error for several different problems, so go through the list in order.

| What you see | What to check |
| --- | --- |
| `npm error enoent Could not read package.json` | The terminal is in the wrong folder. Open the folder that directly contains `package.json` (**File > Open Folder**), then open a new terminal and try again. |
| "This form isn't connected yet" | Line 23 still has the placeholder, or the live website hasn't been published since you changed it. |
| "Your inquiry wasn't sent", and nothing in n8n Executions | 1. The workflow is **published**. 2. The address contains `/webhook/`, not `/webhook-test/`. 3. The address starts with `https://`. 4. **Allowed Origins (CORS)** has your exact website address. 5. You clicked Publish again after changing it. |
| "Your inquiry wasn't sent", but there is an entry in n8n Executions | Open that entry. The node marked red is the one that failed. |
| "We didn't get a confirmation" | A slow step sits before "Reply: received". Move it after. |
| Works on your computer but not on the live website | Your GitHub Pages address is missing from **Allowed Origins (CORS)**, or line 23 still has a `localhost` address. |
| A red cross under **Actions** | Check that **Settings > Pages > Source** is **GitHub Actions**, then run the workflow again. Otherwise click the failed run to read the error. |
| Your change isn't visible | Wait for the green tick under **Actions**, then refresh with `Ctrl + Shift + R` (Mac: `Cmd + Shift + R`). |

---

## Changing prices, projects and contact details

| What | File |
| --- | --- |
| Prices, packages, currency | `src/config/pricing.ts` |
| Portfolio projects | `src/config/portfolio.ts` |
| Email address, social links, menu | `src/config/site.ts` |
| Service descriptions | `src/config/services.ts` |
| Services and budgets in the form | `src/config/form-options.ts` |
| Webhooks and WhatsApp | `src/config/integrations.ts` |
| Colours | The top of `src/index.css` |

**Change a price.** In `src/config/pricing.ts`, edit the number:

```ts
startingPrice: 250,
```

Use `null` instead of a number to show "Custom Quote".

**Add a demo link.** In `src/config/portfolio.ts`, a **View Demo** button appears as soon as you fill in:

```ts
demoUrl: "https://your-demo-address.com",
```

**Use your own project screenshot.** Put the image in `public/projects/`, then write its name in `src/config/portfolio.ts`:

```ts
screenshot: "projects/my-workflow.webp",
screenshotAlt: "Short description of the picture",
```

The real estate website picture is a placeholder design, so replace it when you have a real one.

**Your email address and social links** are not shown until you add them in `src/config/site.ts`.

---

## Project structure and commands

```
src/
  config/        all the settings you will want to change
  sections/      the parts of the page: Hero, Services, Pricing, Portfolio, Process, About, Contact
  components/    reusable pieces: buttons, forms, illustrations, header, footer
  lib/           form checks and sending data to n8n (webhook.ts)
  pages/         home page and "page not found"
  assets/        photos
public/          favicon, social sharing image, fonts, project screenshots
n8n/             the two ready-made workflows
scripts/         setup check, practice server, build helper
.github/         automatic publishing to GitHub Pages
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the website on your computer |
| `npm run check` | Lists settings that still need filling in |
| `npm run mock:n8n` | Starts the practice server |
| `npm run build` | Builds the final website into `dist/` |
| `npm run preview` | Shows the built website on your computer |

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

**Photos.** Dubai, the office and the house are from [Unsplash](https://unsplash.com/license). Kampala is by [Phinley Sperrer on Pexels](https://www.pexels.com/photo/aerial-view-of-kampala-city-skyline-uganda-39554460/). They are stored in the project, so they can't disappear. The font is Mona Sans, under the open licence in `public/fonts/OFL-LICENSE.txt`.
