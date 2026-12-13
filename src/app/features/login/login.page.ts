import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { TranslationService } from '../../core/i18n/translation.service';
import { ThemeService } from '../../core/theme/theme.service';
import { BrandingService } from '../../shared/services/branding.service';

// Shape of the `login` GraphQL mutation response.
// Only the access token is needed here; the backend issues it after validating credentials.
type LoginMutationResult = {
  login: {
    accessToken: string;
  };
};

// GraphQL mutation sent to POST /graphql on submit.
// `LoginInput` carries the normalized email + raw password; the server returns a JWT.
const LOGIN_MUTATION = `mutation Login($input: LoginInput!) { login(input: $input) { accessToken } }`;

@Component({
  selector: 'cis-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss'
})
export class LoginPage {
  // ---- UI state signals (all reactive; template binds to these) ----
  loading = signal(false);          // true while the login request is in flight (disables submit, shows spinner text)
  error = signal<string | null>(null); // translation KEY of the last login error (never raw text — see toErrorKey)
  showPassword = signal(false);     // toggles password input type text/password
  sessionExpired = signal(false);   // true when arriving via /login?session=expired (idle timeout / revoked session)
  lockedEmail = signal<string | null>(null); // email to lock into the form when session expired (forces re-login as same user)
  capsLock = signal(false);         // shows the "Caps Lock is on" hint while typing the password
  showForgotHint = signal(false);   // expands the "forgot password" hint box
  submitted = signal(false);        // becomes true on first submit attempt -> triggers field validation messages

  // ---- Injected services ----
  private readonly fb = inject(FormBuilder);                 // builds the reactive login form
  private readonly translationService = inject(TranslationService); // EN/SW language switching
  private readonly themeService = inject(ThemeService);      // dark/light mode (follows OS unless user toggles)
  private readonly destroyRef = inject(DestroyRef);          // auto-unsubscribes observables when the page is destroyed
  readonly brandingService = inject(BrandingService);    // logo/title/contacts from system settings
  readonly branding = this.brandingService.current;

  // Template refs (#emailInput / #passwordInput) used to move focus and select text.
  private readonly emailInput = viewChild<ElementRef<HTMLInputElement>>('emailInput');
  private readonly passwordInput = viewChild<ElementRef<HTMLInputElement>>('passwordInput');

  // Current UI language, derived from the translation service (drives the EN/SW toggle highlight).
  currentLang = computed(() => this.translationService.currentLang());
  // Dark-mode flag exposed for the theme toggle icon (sun vs moon).
  isDark = this.themeService.isDark;

  /** tel: link with whitespace stripped for the contact phone. */
  telHref(): string {
    return 'tel:' + this.branding().contactPhone.replace(/\s+/g, '');
  }

  /** Switch between dark and light theme; ThemeService persists the choice in localStorage. */
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  // Reactive form model:
  //  - email: required + must look like an email
  //  - password: required
  //  - remember: when true the JWT is also stored in localStorage (survives browser restart);
  //    when false it lives only in sessionStorage (cleared when the tab closes)
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    remember: [true]
  });

  constructor(
    private readonly gql: GraphqlService,   // sends the login mutation to /graphql
    private readonly auth: AuthService,     // stores the returned JWT (sessionStorage/localStorage)
    private readonly router: Router,        // navigates to /home on success
    route: ActivatedRoute                   // reads ?session=expired query param
  ) {
    // Already signed in (e.g. opened /login in a new tab): go straight to the app.
    // Troubleshooting: if this fires unexpectedly, the stored token may be stale —
    // AuthService.isAuthenticated only checks token presence, not validity.
    if (this.auth.isAuthenticated()) {
      this.router.navigateByUrl('/home');
    }

    // Session-expired flow: the auth interceptor redirects here with ?session=expired
    // when the server rejects the token (idle timeout or session revoked by another login).
    this.sessionExpired.set(route.snapshot.queryParamMap.get('session') === 'expired');
    const email = this.sessionExpired() ? this.auth.lastEmail() : null;
    if (email) {
      // Lock the form to the previous account: email is prefilled and disabled so the
      // user must re-enter the password for THAT account (or click "Use a different account").
      this.lockedEmail.set(email);
      this.form.controls.email.setValue(email);
      this.form.controls.email.disable();
    }

    // Any edit clears the previous server error.
    // Without this, a stale "Invalid credentials" banner would linger while the user fixes the form.
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (this.error()) this.error.set(null);
    });

    // Login is pre-branch-selection, so it always uses the global branding scope.
    this.brandingService.apply(null);

    // Focus the first empty/invalid field once the view renders.
    afterNextRender(() => this.focusFirstField());
  }

  /** Show a field error once the user has left the field or tried to submit. */
  showError(name: 'email' | 'password'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  /** Track Caps Lock while typing so we can warn the user their password may fail. */
  checkCapsLock(event: KeyboardEvent): void {
    if (typeof event.getModifierState === 'function') {
      this.capsLock.set(event.getModifierState('CapsLock'));
    }
  }

  /** "Use a different account" — unlocks the email field after a session-expired redirect. */
  useDifferentAccount(): void {
    this.lockedEmail.set(null);
    this.sessionExpired.set(false);
    this.submitted.set(false);
    this.form.controls.email.enable();
    this.form.controls.email.setValue('');
    this.form.controls.email.markAsUntouched();
    setTimeout(() => this.emailInput()?.nativeElement.focus());
  }

  /** Toggle password visibility (the eye icon inside the password field). */
  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  /** Switch UI language (EN/SW); persists via TranslationService. */
  setLanguage(lang: 'en' | 'sw'): void {
    this.translationService.setLanguage(lang);
  }

  /**
   * Main submit handler.
   * Flow: guard against double-submit -> mark submitted (shows validation errors)
   * -> bail if form invalid -> normalize email -> call `login` mutation
   * -> on success store JWT + remember preference and go to /home
   * -> on failure map the error to a translated message and re-select the password.
   */
  onSubmit(): void {
    if (this.loading()) return;

    this.submitted.set(true);
    if (this.form.invalid) {
      this.focusFirstField();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const { email, password, remember } = this.form.getRawValue();
    // Normalize so "User@X.com " and "user@x.com" hit the same account.
    const normalizedEmail = String(email ?? '').trim().toLowerCase();

    this.gql
      .request<LoginMutationResult>(LOGIN_MUTATION, { input: { email: normalizedEmail, password } })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.auth.setLastEmail(normalizedEmail);
          // remember=true  -> localStorage (persists across browser restarts)
          // remember=false -> sessionStorage only (this tab/session)
          this.auth.setAccessToken(res.login.accessToken, !!remember);
          this.loading.set(false);
          this.router.navigateByUrl('/home');
        },
        error: (e: unknown) => {
          this.loading.set(false);
          // error() holds a translation KEY (e.g. 'login.errInvalid'), rendered via | translate.
          this.error.set(this.toErrorKey(e));
          // Select the password so the user can retype without deleting first.
          this.passwordInput()?.nativeElement.select();
        }
      });
  }

  /** Focus the email field if it's empty/invalid, otherwise the password field. */
  private focusFirstField(): void {
    const email = this.emailInput()?.nativeElement;
    const target = email && (this.form.controls.email.invalid || !this.form.controls.email.value) ? email : this.passwordInput()?.nativeElement;
    target?.focus();
  }

  /**
   * Map backend/network failures to a translated, user-friendly message key.
   * The `error` signal only ever stores these keys — never raw server text —
   * so the template can render them with `| translate` in EN/SW.
   * Troubleshooting: if users report a generic message, check the browser
   * Network tab for the real GraphQL error, then add a matching branch here.
   */
  private toErrorKey(e: unknown): string {
    if (e instanceof HttpErrorResponse) {
      return e.status === 0 || e.status >= 500 ? 'login.errNetwork' : 'login.errGeneric';
    }
    const message = e instanceof Error ? e.message : '';
    if (/invalid credentials/i.test(message)) return 'login.errInvalid';
    if (/inactive/i.test(message)) return 'login.errInactive';
    return message || 'login.errGeneric';
  }
}
