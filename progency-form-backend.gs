/**
 * THE PROGENCY — form backend
 * ---------------------------------------------------------------------------
 * One web app, two forms. The website posts JSON with a "type" field:
 *
 *   type: "brief"   -> the project brief on /contact/
 *   type: "career"  -> the careers form on /careers/
 *
 * Each goes to its own spreadsheet and its own Discord channel.
 *
 * ---------------------------------------------------------------------------
 * SECRETS ARE NOT IN THIS FILE, AND MUST NOT BE
 *
 * A Discord webhook URL is a password: anyone holding it can post into that
 * channel. This file lives in a public GitHub repository, so the webhooks and
 * sheet ids are read at runtime from Script Properties instead.
 *
 * Set them once in the Apps Script editor:
 *   Project Settings -> Script Properties -> Add script property
 *
 *   BRIEF_SHEET_ID             id of the "Project Briefs" spreadsheet
 *   BRIEF_DISCORD_WEBHOOK      webhook URL for the brief channel
 *   CAREER_SHEET_ID            id of the "Career Applications" spreadsheet
 *   CAREER_DISCORD_WEBHOOK     webhook URL for the careers channel
 *
 * A spreadsheet id is the long string in its URL between /d/ and /edit.
 * To revoke a webhook: Discord channel settings -> Integrations -> Webhooks.
 *
 * ---------------------------------------------------------------------------
 * DEPLOY
 *   Deploy -> New deployment -> Web app
 *     Execute as:     Me
 *     Who has access: Anyone
 *   Copy the /exec URL into FORM_ENDPOINT in src/app.html, then run
 *   `node build.mjs`.
 *
 * Changing a Script Property takes effect immediately — no redeploy needed.
 * Changing this code does need a new deployment version.
 */

/* Each form: where its rows go, what the columns are, and how it reads. */
var FORMS = {
  brief: {
    sheetIdProp: 'BRIEF_SHEET_ID',
    webhookProp: 'BRIEF_DISCORD_WEBHOOK',
    tab: 'Briefs',
    title: 'New project brief',
    colour: 4020990,                                   /* #3D5AFE */
    headers: ['Received', 'Name', 'Email', 'Country code', 'Phone',
              'Field', 'Requirements', 'Message', 'Page'],
    fields: ['name', 'email', 'cc', 'phone', 'field', 'requirements', 'message', 'page']
  },
  career: {
    sheetIdProp: 'CAREER_SHEET_ID',
    webhookProp: 'CAREER_DISCORD_WEBHOOK',
    tab: 'Applications',
    title: 'New career application',
    colour: 1294839,                                   /* a calmer blue */
    headers: ['Received', 'Name', 'Email', 'Country code', 'Phone', 'Working field',
              'Role wanted', 'Experience', 'Looking for', 'Portfolio', 'Message', 'Page'],
    fields: ['name', 'email', 'cc', 'phone', 'field', 'role', 'experience',
             'worktype', 'portfolio', 'message', 'page']
  }
};

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { d = (e && e.parameter) || {}; }

  var cfg = FORMS[d.type] || FORMS.brief;      /* unknown type falls back to brief */
  var props = PropertiesService.getScriptProperties();

  var values = cfg.fields.map(function (k) { return String(d[k] == null ? '' : d[k]); });

  appendRow_(props.getProperty(cfg.sheetIdProp), cfg, values);
  notifyDiscord_(props.getProperty(cfg.webhookProp), cfg, values);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function appendRow_(sheetId, cfg, values) {
  if (!sheetId) { log_('sheet', 'missing ' + cfg.sheetIdProp); return; }
  try {
    var ss = SpreadsheetApp.openById(sheetId);
    var sh = ss.getSheetByName(cfg.tab);
    if (!sh) {
      sh = ss.insertSheet(cfg.tab);
      sh.appendRow(cfg.headers);
      sh.getRange(1, 1, 1, cfg.headers.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    /* phone and country code are text: otherwise "+91" is eaten and a leading
       zero is dropped the moment Sheets decides the cell is a number */
    sh.getRange(1, 4, sh.getMaxRows(), 2).setNumberFormat('@');
    sh.appendRow([new Date()].concat(values));
  } catch (err) { log_('sheet', err); }
}

function notifyDiscord_(webhook, cfg, values) {
  if (!webhook || webhook.indexOf('http') !== 0) { log_('discord', 'missing ' + cfg.webhookProp); return; }
  try {
    /* headers[0] is "Received", which Discord does not need */
    var fields = [];
    for (var i = 0; i < values.length; i++) {
      var name = cfg.headers[i + 1];
      if (name === 'Page') continue;
      var v = values[i];
      if (!v) continue;
      fields.push({
        name: name,
        value: String(v).slice(0, 1000),
        inline: (name === 'Name' || name === 'Working field' || name === 'Field' ||
                 name === 'Experience' || name === 'Looking for')
      });
    }
    UrlFetchApp.fetch(webhook, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({
        username: 'Progency Site',
        embeds: [{
          title: cfg.title,
          color: cfg.colour,
          fields: fields,
          timestamp: new Date().toISOString()
        }]
      })
    });
  } catch (err) { log_('discord', err); }
}

function doGet() {
  return ContentService.createTextOutput('Progency form endpoint is live.');
}

function log_(where, err) {
  console.error(where + ': ' + err);
}

/* ---- run these from the editor to check the wiring --------------------- */

function testBrief() {
  doPost({ postData: { contents: JSON.stringify({
    type: 'brief', name: 'Test Person', email: 'test@example.com',
    cc: '+91', phone: '9999999999', field: 'Creative',
    requirements: '8 reels a month', message: 'Testing the brief pipeline.',
    page: '/contact/'
  })}});
}

function testCareer() {
  doPost({ postData: { contents: JSON.stringify({
    type: 'career', name: 'Test Applicant', email: 'applicant@example.com',
    cc: '+91', phone: '9999999999', field: 'Motion Design',
    role: 'Motion designer, full-time', experience: '1-3 years',
    worktype: 'Full-time', portfolio: 'https://example.com/work',
    message: 'Testing the careers pipeline.', page: '/careers/'
  })}});
}

/** Confirms every property is set, without printing any of their values. */
function checkSetup() {
  var p = PropertiesService.getScriptProperties();
  ['BRIEF_SHEET_ID', 'BRIEF_DISCORD_WEBHOOK', 'CAREER_SHEET_ID', 'CAREER_DISCORD_WEBHOOK']
    .forEach(function (k) {
      console.log(k + ': ' + (p.getProperty(k) ? 'set' : 'MISSING'));
    });
}
