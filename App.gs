const ZTR = Object.freeze({
  APP_NAME:'ZTR Race Hub',TZ:'Asia/Jakarta',PREFIX:'ZTR',MAX_PHOTO_BYTES:5*1024*1024,PHOTO_TYPES:['image/jpeg','image/png','image/webp'],
  FLYER_STATUSES:['Pengajuan Masuk','Menunggu Verifikasi','Antrean Desain','Proses Desain','Perlu Revisi','Siap Posting','Sudah Posting','Ditolak','Dibatalkan'],
  ROLES:['SUPER_ADMIN','EVENT_ADMIN','MEMBERSHIP','MEDIA_CREATIVE','VIEWER'],
  PERMISSIONS:{
    SUPER_ADMIN:['DASHBOARD_READ','RUNNER_READ','RUNNER_WRITE','EVENT_READ','EVENT_WRITE','FLYER_READ','FLYER_WRITE','MEDIA_READ','MEDIA_WRITE','CONTENT_READ','CONTENT_WRITE','SETTINGS_READ','SETTINGS_WRITE','USER_WRITE'],
    EVENT_ADMIN:['DASHBOARD_READ','RUNNER_READ','EVENT_READ','EVENT_WRITE','CONTENT_READ'],
    MEMBERSHIP:['DASHBOARD_READ','RUNNER_READ','RUNNER_WRITE','EVENT_READ','FLYER_READ','CONTENT_READ'],
    MEDIA_CREATIVE:['DASHBOARD_READ','RUNNER_READ','EVENT_READ','FLYER_READ','FLYER_WRITE','MEDIA_READ','MEDIA_WRITE','CONTENT_READ'],
    VIEWER:['DASHBOARD_READ','RUNNER_READ','EVENT_READ','FLYER_READ','CONTENT_READ']
  }});
function doGet(){const t=HtmlService.createTemplateFromFile('Index');t.boot=JSON.stringify(getBootData_());return t.evaluate().setTitle(ZTR.APP_NAME).addMetaTag('viewport','width=device-width, initial-scale=1')}
function include(name){return HtmlService.createHtmlOutputFromFile(name).getContent()}
function getBootData_(){const user=getCurrentUser_();return{appName:ZTR.APP_NAME,admin:!!user,user:user?{email:user.email,name:user.name,role:user.role,permissions:user.permissions}:null}}
function healthCheck(){const ss=db_(),required=Object.keys(SCHEMA),missing=required.filter(n=>!ss.getSheetByName(n)),p=PropertiesService.getScriptProperties();return{ok:missing.length===0,spreadsheetId:ss.getId(),spreadsheetUrl:ss.getUrl(),missingSheets:missing,photoFolderId:p.getProperty('ZTR_PHOTO_FOLDER_ID')||'',bannerFolderId:p.getProperty('ZTR_BANNER_FOLDER_ID')||'',mediaFolderId:p.getProperty('ZTR_MEDIA_FOLDER_ID')||'',supportFolderId:p.getProperty('ZTR_SUPPORT_FOLDER_ID')||''}}
