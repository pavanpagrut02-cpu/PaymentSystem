import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { UserProfile } from '../../shared/models/auth.models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  currentUser: UserProfile | null = null;
  loading = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.loading = true;
      this.authService.getProfile().subscribe({
        next: user => {
          this.currentUser = user;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
    }
  }

  get userInitial(): string {
    return this.currentUser?.name?.charAt(0)?.toUpperCase() ?? 'U';
  }

  get memberSince(): string {
    if (!this.currentUser?.createdAt) return 'N/A';
    return new Date(this.currentUser.createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
