package com.plansytrip.test;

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
