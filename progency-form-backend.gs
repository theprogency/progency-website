/**
 * THE PROGENCY — project brief backend
 * -------------------------------------------------------------
 * Receives the website form, appends a row to a Google Sheet,
 * and pings Discord + WhatsApp.
 *
 * SETUP (about 10 minutes, all free)
 *
 * 1.  SHEET
 *     Create a Google Sheet. From its URL copy the long id between
 *     /d/  and  /edit  and paste it into SHEET_ID below.
 *
 * 2.  DISCORD — already done.
 *     A webhook named "Captain Hook" was created on the
 *     #form-notification channel of THE PROGENCY server, and its URL is
 *     already filled in below. A test brief was posted through it and
 *     arrived, so this leg is proven working.
 *     Treat that URL as a password: anyone holding it can post into the
 *     channel. Never put it in the website's HTML — it belongs only here,
 *     server-side. To revoke it: channel settings -> Integrations ->
 *     Webhooks -> Delete Webhook.
 *
 * 3.  WHATSAPP — blocked for now, not your fault.
 *     CallMeBot's free WhatsApp bot is at capacity: its own page says
 *     "The bot is currently full. Please check back in a few days; once
 *     slots are available, the phone number will be visible." The number
 *     you would message is masked until then, so no API key can be issued.
 *     Options:
 *       a) check CallMeBot again in a few days, then put the key in
 *          CALLMEBOT_KEY below — nothing else needs changing;
 *       b) skip it. Discord already push-notifies your phone through the
 *          Discord app, and this script emails you as well;
 *       c) use Twilio's WhatsApp sandbox (free trial, needs a signup).
 *     Leaving CALLMEBOT_KEY empty simply skips the WhatsApp step.
 *
 * 4.  DEPLOY
 *     script.google.com -> New project -> paste this whole file.
 *     Deploy -> New deployment -> type "Web app"
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Copy the /exec URL it gives you.
 *
 * 5.  CONNECT
 *     In index.html find  var FORM_ENDPOINT = '';
 *     and paste that /exec URL between the quotes.
 */

var SHEET_ID        = 'PASTE_YOUR_SHEET_ID_HERE';
var SHEET_TAB       = 'Briefs';
var DISCORD_WEBHOOK = 'PASTE_YOUR_DISCORD_WEBHOOK_URL_HERE';
var WHATSAPP_TO     = '918080112336';
var CALLMEBOT_KEY   = '';          // CallMeBot is full right now — see step 3
var NOTIFY_EMAIL    = 'helloprogency@gmail.com';

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { d = e.parameter || {}; }

  var row = [
    new Date(),
    d.name || '',
    d.email || '',
    d.phone || '',
    d.field || '',
    d.requirements || '',
    d.message || ''
  ];

  // ---- 1. sheet ----
  try {
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sh = ss.getSheetByName(SHEET_TAB);
    if (!sh) {
      sh = ss.insertSheet(SHEET_TAB);
      sh.appendRow(['Received','Name','Email','Phone','Field','Requirements','Message']);
      sh.getRange('A1:G1').setFontWeight('bold');
    }
    sh.appendRow(row);
  } catch (err) { log_('sheet', err); }

  // ---- 2. discord ----
  try {
    if (DISCORD_WEBHOOK.indexOf('http') === 0) {
      UrlFetchApp.fetch(DISCORD_WEBHOOK, {
        method: 'post',
        contentType: 'application/json',
        muteHttpExceptions: true,
        payload: JSON.stringify({
          username: 'Progency Site',
          embeds: [{
            title: 'New project brief',
            color: 4020990,                   // #3D5AFE
            fields: [
              { name: 'Name',         value: d.name  || '-', inline: true },
              { name: 'Field',        value: d.field || '-', inline: true },
              { name: 'Email',        value: d.email || '-' },
              { name: 'Phone',        value: d.phone || '-' },
              { name: 'Requirements', value: d.requirements || '-' },
              { name: 'Message',      value: (d.message || '-').slice(0, 1000) }
            ],
            timestamp: new Date().toISOString()
          }]
        })
      });
    }
  } catch (err) { log_('discord', err); }

  // ---- 3. whatsapp ----
  try {
    if (CALLMEBOT_KEY) {
      var text = 'New Progency brief\n' +
                 'Name: '  + (d.name  || '-') + '\n' +
                 'Field: ' + (d.field || '-') + '\n' +
                 'Email: ' + (d.email || '-') + '\n' +
                 'Phone: ' + (d.phone || '-') + '\n' +
                 (d.requirements || '');
      UrlFetchApp.fetch(
        'https://api.callmebot.com/whatsapp.php?phone=' + WHATSAPP_TO +
        '&text=' + encodeURIComponent(text) +
        '&apikey=' + CALLMEBOT_KEY,
        { muteHttpExceptions: true });
    }
  } catch (err) { log_('whatsapp', err); }

  // ---- 4. email backup ----
  try {
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL,
        'New project brief — ' + (d.name || 'website') + ' (' + (d.field || '-') + ')',
        row.slice(1).join('\n'));
    }
  } catch (err) { log_('mail', err); }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('Progency form endpoint is live.');
}

function log_(where, err) {
  console.error(where + ': ' + err);
}

/** Run this once from the editor to check everything is wired up. */
function testBrief() {
  doPost({ postData: { contents: JSON.stringify({
    name: 'Test Person', email: 'test@example.com', phone: '0000000000',
    field: 'Creative', requirements: '8 reels a month', message: 'Just testing the pipeline.'
  })}});
}
