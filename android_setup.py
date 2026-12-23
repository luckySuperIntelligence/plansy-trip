import os,re,shutil,glob,subprocess
A='/home/claude/prepo/android/';M=A+'app/src/main/';J=M+'java/com/plansytrip/test/'
os.makedirs(J,exist_ok=True)
open(J+'MainActivity.java','w').write('''package com.plansytrip.test;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle state) {
        registerPlugin(PhonePlugin.class);
        super.onCreate(state);
    }
}
''')
open(J+'PhonePlugin.java','w').write('''package com.plansytrip.test;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.view.WindowManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;

/** Saves a finished film or file where the person can find it, and keeps the screen on while a film is made. */
@CapacitorPlugin(name = "Phone")
public class PhonePlugin extends Plugin {

    @PluginMethod
    public void save(PluginCall call) {
        String uri = call.getString("uri", "");
        String name = call.getString("name", "Plansy Trip");
        String mime = call.getString("mime", "application/octet-stream");
        execute(() -> {
            ContentResolver cr = getContext().getContentResolver();
            Uri out = null;
            try {
                File in = new File(Uri.parse(uri).getPath()).getCanonicalFile();
                // only files that this app itself placed in its private cache
                if (!in.getPath().startsWith(new File(getContext().getCacheDir(), "out").getCanonicalPath() + File.separator)) {
                    call.reject("Not allowed");
                    return;
                }
                boolean video = mime.startsWith("video/"), picture = mime.startsWith("image/");
                Uri where = video
                    ? MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
                    : picture
                        ? MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
                        : MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                String folder = (video ? Environment.DIRECTORY_MOVIES : picture ? Environment.DIRECTORY_PICTURES : Environment.DIRECTORY_DOWNLOADS) + "/Plansy Trip";
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, folder);
                v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                out = cr.insert(where, v);
                try (InputStream i = new FileInputStream(in); OutputStream o = cr.openOutputStream(out)) {
                    byte[] b = new byte[1 << 16];
                    int n;
                    while ((n = i.read(b)) > 0) o.write(b, 0, n);
                }
                v.clear();
                v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                cr.update(out, v, null, null);
                JSObject r = new JSObject();
                r.put("folder", folder);
                call.resolve(r);
            } catch (Exception e) {
                if (out != null) cr.delete(out, null, null);
                call.reject("Could not save", e);
            }
        });
    }

    @PluginMethod
    public void awake(PluginCall call) {
        boolean on = call.getBoolean("on", false);
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }

    @PluginMethod
    public void settings(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
        i.putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName());
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }
}
''')
f=M+'AndroidManifest.xml';t=open(f).read()
if 'dataExtraction' not in t:
    t=t.replace('android:allowBackup="true"','android:allowBackup="false"\n        android:dataExtractionRules="@xml/no_backup"\n        android:fullBackupContent="false"\n        android:usesCleartextTraffic="false"')
    t=t.replace('android:launchMode="singleTask"','android:launchMode="singleTask"\n            android:screenOrientation="portrait"\n            android:windowSoftInputMode="adjustResize"')
    t=t.replace('<uses-permission android:name="android.permission.INTERNET" />','<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.VIBRATE" />\n    <!-- Rings the reminders at the right minute. For the Play Store version, use inexact alarms instead. -->\n    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />')
    open(f,'w').write(t)
open(M+'res/xml/no_backup.xml','w').write('<?xml version="1.0" encoding="utf-8"?>\n<data-extraction-rules>\n    <cloud-backup><exclude domain="root" /></cloud-backup>\n    <device-transfer><exclude domain="root" /></device-transfer>\n</data-extraction-rules>\n')
f=A+'variables.gradle';t=open(f).read();open(f,'w').write(re.sub(r'minSdkVersion = \d+','minSdkVersion = 29',t))
f=A+'app/build.gradle';t=open(f).read()
if 'signingConfigs' not in t:
    t=t.replace('versionCode 1\n','versionCode (System.getenv("BUILD_NO") ?: "1").toInteger()\n').replace('versionName "1.0"','versionName "0.1-test." + (System.getenv("BUILD_NO") ?: "1")')
    t=t.replace('    buildTypes {\n        release {\n','    // A key for test builds only. The store version must use its own secret key.\n    signingConfigs {\n        test {\n            storeFile file("test-key.jks")\n            storePassword "plansytest"\n            keyAlias "plansy-test"\n            keyPassword "plansytest"\n        }\n    }\n    buildTypes {\n        debug { signingConfig signingConfigs.test }\n        release {\n            signingConfig signingConfigs.test\n')
    assert 'signingConfigs.test' in t;open(f,'w').write(t)
k=A+'app/test-key.jks'
if not os.path.exists(k):subprocess.run(['keytool','-genkeypair','-keystore',k,'-alias','plansy-test','-storepass','plansytest','-keypass','plansytest','-keyalg','RSA','-keysize','3072','-validity','10000','-dname','CN=Plansy Trip test build'],check=True,capture_output=True)
for g in glob.glob(M+'res/drawable*/splash.png'):os.remove(g)
for d in glob.glob(M+'res/drawable-land*')+glob.glob(M+'res/drawable-port*')+[M+'res/drawable-v24']:shutil.rmtree(d,ignore_errors=True)
f=M+'res/values/styles.xml';t=open(f).read()
t=t.replace('<item name="android:background">@drawable/splash</item>','<item name="windowSplashScreenBackground">#2447F0</item>\n        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>');open(f,'w').write(t)
open(M+'res/values/ic_launcher_background.xml','w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#2447F0</color>\n</resources>\n')
p=M+'res/drawable/ic_launcher_background.xml'
if os.path.exists(p):os.remove(p)
# the road P as the small white sign in the status bar
open(M+'res/drawable/ic_stat_plansy.xml','w').write('''<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="120" android:viewportHeight="120">
    <path android:pathData="M22,112C36,106 41,98 41,86V48A26,26 0 1 1 67,74H60" android:strokeColor="#FFFFFFFF" android:strokeWidth="19" android:strokeLineCap="round" android:fillColor="#00000000" />
    <path android:pathData="M67,39a9,9 0 1 0 0.01,0z" android:fillColor="#FFFFFFFF" />
</vector>
''')
# launcher icons
from playwright.sync_api import sync_playwright
L=open('/home/claude/plansy/art.js').read();L=re.search(r"const LOGO=\(c=''\)=>`(.*?)`;",L).group(1).replace('${c}','')
inner=re.search(r'<g clip-path[^>]*>(.*)</g>',L).group(1)
with sync_playwright() as pw:
    b=pw.chromium.launch();g=b.new_page(viewport={'width':432,'height':432})
    for d,s in dict(mdpi=1,hdpi=1.5,xhdpi=2,xxhdpi=3,xxxhdpi=4).items():
        D=f'{M}res/mipmap-{d}/'
        def shot(n,px,svg):
            g.set_viewport_size({'width':px,'height':px});g.set_content(f'<body style="margin:0">{svg}</body>');g.screenshot(path=D+n+'.png',omit_background=True)
        # the visible circle is the middle two thirds, so the picture is drawn a little smaller and runs out to the edges
        px=int(108*s);shot('ic_launcher_foreground',px,f'<svg width="{px}" height="{px}" viewBox="-32 -30 184 184"><rect x="-40" y="-40" width="220" height="220" fill="#2447f0"/><path d="M-40 100Q-14 102 -10 92Q18 70 44 84T132 74Q150 62 170 70V170H-40Z" fill="#12b5a6"/>'+re.sub(r'<rect.*?/>|<path d="M-10 92.*?/>','',inner).replace('M6 128C34 122','M-26 150C24 138').replace('M14 124C36 117','M-20 148C26 134')+'</svg>')
        px=int(48*s);shot('ic_launcher',px,L.replace('<svg','<svg style="width:100%;height:100%;display:block"'));shot('ic_launcher_round',px,L.replace('<svg','<svg style="width:100%;height:100%;display:block"').replace('rx="30"','rx="60"'))
    b.close()
