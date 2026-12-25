import UIKit
import Capacitor
import Photos
import AVFoundation

class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        return true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}

/// Saves a finished film or picture to Photos and other files to the Files app, and keeps the screen on while a film is made.
@objc(PhonePlugin)
class PhonePlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "PhonePlugin"
    let jsName = "Phone"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "save", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "awake", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "settings", returnType: CAPPluginReturnPromise)
    ]

    @objc func save(_ call: CAPPluginCall) {
        let mime = call.getString("mime") ?? "application/octet-stream"
        let name = ((call.getString("name") ?? "Plansy Trip") as NSString).lastPathComponent
        guard let text = call.getString("uri"), let url = URL(string: text)?.standardizedFileURL.resolvingSymlinksInPath(), url.isFileURL,
              let cache = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first else {
            call.reject("Not allowed")
            return
        }
        // only files that this app itself placed in its private cache
        let own = cache.appendingPathComponent("out").standardizedFileURL.resolvingSymlinksInPath().path + "/"
        guard url.path.hasPrefix(own) else {
            call.reject("Not allowed")
            return
        }
        let video = mime.hasPrefix("video/"), picture = mime.hasPrefix("image/")
        guard picture || (video && UIVideoAtPathIsCompatibleWithSavedPhotosAlbum(url.path)) else {
            do {
                let folder = try FileManager.default.url(for: .documentDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
                let to = folder.appendingPathComponent(name)
                try? FileManager.default.removeItem(at: to)
                try FileManager.default.copyItem(at: url, to: to)
                call.resolve(["folder": "Files"])
            } catch {
                call.reject("Could not save", nil, error)
            }
            return
        }
        PHPhotoLibrary.requestAuthorization(for: .addOnly) { status in
            guard status == .authorized || status == .limited else {
                call.reject("Photos access was not given")
                return
            }
            PHPhotoLibrary.shared().performChanges({
                let options = PHAssetResourceCreationOptions()
                options.originalFilename = name
                PHAssetCreationRequest.forAsset().addResource(with: video ? .video : .photo, fileURL: url, options: options)
            }, completionHandler: { done, error in
                if done { call.resolve(["folder": "Photos"]) } else { call.reject("Could not save", nil, error) }
            })
        }
    }

    @objc func awake(_ call: CAPPluginCall) {
        let on = call.getBool("on") ?? false
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }

    @objc func settings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let url = URL(string: UIApplication.openNotificationSettingsURLString) { UIApplication.shared.open(url) }
            call.resolve()
        }
    }
}
