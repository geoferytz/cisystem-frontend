import { Component, inject, signal } from '@angular/core';
import { PwaService } from './core/pwa.service';
import { SessionService } from './core/auth/session.service';
import { RouterOutlet } from '@angular/router';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <!-- Splash screen: mobile-only (CSS hides it on tablet/desktop), shown once
         per app load, then fades out. Desktop boots straight into the app. -->
    @if (splashVisible()) {
      <div class="cis-splash" [class.cis-splash-out]="splashHiding()" aria-hidden="true">
        <div class="cis-splash-glow" ></div>
        <div class="cis-splash-card">
          <img src="/icona.png" alt="NABOO" class="cis-splash-logo" />
        </div>
        <div class="cis-splash-title">NABOO</div>
        <div class="cis-splash-tag">Sales &amp; Management System</div>
        <div class="cis-splash-bar"><span></span></div>
      </div>
    }
    @if (!pwa.online() || pwa.updateAvailable() || pwa.installError()) {
      <aside class="cis-pwa-status" aria-label="App status">
        @if (!pwa.online()) {
          <p role="status">You are offline. Live data and saving require a connection.</p>
        }
        @if (pwa.updateAvailable()) {
          <p role="status">An update is ready. Save your work before reloading.</p>
          <button type="button" (click)="pwa.reload()">Reload app</button>
        }
        @if (pwa.installError()) {
          <p role="status">{{ pwa.installError() }}</p>
        }
      </aside>
    }
    <router-outlet />
    @if (pwa.canInstall()) {
      <footer class="cis-install-footer" aria-label="App installation">
        <button type="button" (click)="pwa.install()">Install NABOO</button>
      </footer>
    }
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly pwa = inject(PwaService);
  protected readonly title = signal('frontend');

  // Splash timing: visible ~1.9s total, with a 350ms fade-out before removal.
  splashVisible = signal(true);
  splashHiding = signal(false);

  constructor() {
    inject(SessionService).start();
    if (Capacitor.isNativePlatform()) {
      // Route Android Back through browser history so canDeactivate guards still run;
      // at the root, minimize instead of finishing the activity.
      CapacitorApp.addListener('backButton', ({ canGoBack }) =>
        canGoBack ? window.history.back() : CapacitorApp.minimizeApp()
      );
    }
    setTimeout(() => this.splashHiding.set(true), 1550);
    setTimeout(() => this.splashVisible.set(false), 1950);
  }
}
