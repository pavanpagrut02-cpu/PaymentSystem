import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { AuthService } from './core/services/auth.service';
import { ToastService, Toast } from './core/services/toast.service';
import { UserProfile } from './shared/models/auth.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  isAuthenticated = false;
  currentUser: UserProfile | null = null;
  sidebarOpen = false;
  toasts: Toast[] = [];

  private subs = new Subscription();

  constructor(
    public authService: AuthService,
    private toastService: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Set initial auth state synchronously from token/cache
    this.isAuthenticated = this.authService.isAuthenticated();

    // If a valid token exists but user isn't cached (e.g. hard reload), fetch profile
    if (this.isAuthenticated && !this.authService.getCurrentUser()) {
      this.authService.getProfile().subscribe({ error: () => {} });
    }

    this.subs.add(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
        this.isAuthenticated = this.authService.isAuthenticated();
      })
    );

    this.subs.add(
      this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
        this.isAuthenticated = this.authService.isAuthenticated();
        this.sidebarOpen = false;
      })
    );

    this.subs.add(
      this.toastService.toast$.subscribe(toast => {
        this.toasts.push(toast);
        setTimeout(() => this.removeToast(toast.id), 4000);
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get userInitial(): string {
    return this.currentUser?.name?.charAt(0)?.toUpperCase() ?? 'U';
  }

  get userName(): string {
    return this.currentUser?.name ?? '';
  }

  get userEmail(): string {
    return this.currentUser?.email ?? '';
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  removeToast(id: number): void {
    this.toasts = this.toasts.filter(t => t.id !== id);
  }

  toastIcon(type: Toast['type']): string {
    const icons: Record<Toast['type'], string> = {
      success: 'bi-check-circle-fill',
      error: 'bi-x-circle-fill',
      info: 'bi-info-circle-fill'
    };
    return icons[type];
  }
}
