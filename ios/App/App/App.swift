import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            // the pages start below the clock and reach down to the bottom edge
            ZStack {
                Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 18 / 255, green: 18 / 255, blue: 43 / 255, alpha: 1) : .white })
                    .ignoresSafeArea()
                CapacitorView()
                    .ignoresSafeArea(.container, edges: .bottom)
                    .ignoresSafeArea(.keyboard)
            }
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
