---
layout: yasal
lang: en
ceviri: /cerez-politikasi/
title: Cookie Policy
kisa_ad: Cookie Policy
sira: 2
permalink: /en/cookie-policy/
guncelleme: 30 December 2026
aciklama: How cookies and similar browser storage technologies are used on this website.
---
{%- assign eposta = site.data.iletisim.eposta -%}

This policy explains how cookies and similar browser storage technologies are used on the website at **{{ site.url | remove: "https://" }}** (the "Site").

## In short

- The Site **does not use cookies**.
- There is no advertising, social media plugin or any tool that tracks you across websites.
- The number of visitors is counted **without cookies and without identifying you**. If you prefer not to be counted, you can turn it off [with the button below](#sayac).
- Your choice of light or dark theme is stored in your browser **only when you press the theme button**. An unfinished message in the quote form is also kept in your own browser while the tab is open.
- That is why no cookie consent banner is shown on the Site.

## What is a cookie?

Cookies are small text files that the websites you visit store in your browser. Websites may use them to keep you signed in, remember your preferences, collect visitor statistics or show ads. The browser's "local storage" (localStorage) is a similar technology.

## What the Site uses

| Name | Type | What it does | How long it stays |
|---|---|---|---|
| `tema` | Local storage (localStorage) | Remembers the theme you chose (light/dark); its value is only `acik` or `koyu` | Until you delete it from your browser |
| `sayma` | Local storage (localStorage) | Remembers that you turned the visitor counter off; its value is only `1` | Until you turn the counter back on or delete it from your browser |

These entries stay only in your browser, are not sent to me or anyone else, and do not contain any information that identifies you. They are not created if you never press the related button. As these functional entries are created entirely at your request, no separate consent is asked for them.

The Site also briefly stores a version number in your browser's session storage (sessionStorage) to load the latest version of the page automatically; when you switch languages, an entry for the transition animation is kept for less than a second. These entries contain no personal data and are deleted when you close the tab.

When you start writing in the quote form, your message and the service and package you chose are kept in session storage (`teklif-taslak`) so that you do not lose them if the page reloads. Your name and email address are not written to this entry. It stays only in your browser and is deleted when you send the form or close the tab.

## Visitor counter
{: #sayac}

To see how many people visit the Site and which pages are read, the Site uses **Web Analytics** by Vercel, its hosting provider. This service does not write cookies to your browser. Visitors are counted with a code generated from the request your browser sends, which is discarded after 24 hours and cannot be used to follow you on other websites.

- **Recorded:** the page opened, date and time, the site you came from (for example Google), approximate location (country, region, city), device type, operating system and browser.
- **Not recorded:** your name, your email address, what you write in the form and your IP address do not appear in the statistics.
- If your browser sends a "do not track me" signal (Do Not Track or Global Privacy Control), you are not counted.

<p class="sayac-ayar"><button class="lg-btn" type="button" data-sayac data-sayma="Do not count this browser" data-say="Count this browser again" hidden>Do not count this browser</button> <span role="status" data-sayac-durum data-acik="The counter is on in this browser." data-kapali="The counter is off in this browser; your visits are not counted." data-hata="Your browser does not allow this preference to be stored."></span></p>

## Third parties

- **Fonts and other files** are loaded from the Site's own server. Opening the page sends no requests to third-party services such as Google Fonts.
- **Contact form:** when you press "Request a free quote", your message is forwarded to the Web3Forms (web3forms.com) service. If JavaScript is turned off in your browser, the form is sent to Web3Forms, which then redirects you back to this site; during that step Web3Forms may use its own cookies.
- **External links:** when you click links to sites such as GitHub, Instagram, Oyunhane and Lazer Bahçesi, those sites' own cookie and privacy policies apply.
- **The admin panel** (/admin) is only for the site owner. It does not create any entries for visitors.

## How to delete your preferences

To delete your theme preference, you can clear this site's data (cookies and site data) in your browser settings. For example, in Chrome you can click the site icon in the address bar and delete the data under "Site settings". If you browse in a private window, the preference is deleted automatically when the window is closed.

## Contact

If you have questions about this policy, you can write to <a class="legal__mail" href="mailto:{{ eposta }}" data-copy-email title="Click to copy">{{ eposta }}</a>. You can find how your personal data is processed in the [Privacy Notice]({{ '/en/privacy-notice/' | relative_url }}) and the [Privacy Policy]({{ '/en/privacy-policy/' | relative_url }}).
