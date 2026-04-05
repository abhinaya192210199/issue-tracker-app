import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './issue-list.html'
})
export class IssueListComponent implements OnInit {

  issues: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadIssues();
  }

  loadIssues() {
    this.api.getIssues().subscribe({
      next: (res: any) => {
        console.log("ISSUE DATA:", res);

        if (res && res.length > 0) {
          this.issues = res;
        } else {
          // 🔥 TEMP DATA
          this.issues = [
            {
              title: 'Water Problem',
              description: 'No water in hostel',
              category: 'Hostel',
              status: 'Pending'
            },
            {
              title: 'Projector Issue',
              description: 'Projector not working',
              category: 'Academic',
              status: 'Resolved'
            }
          ];
        }
      },
      error: () => {
        // 🔥 FALLBACK DATA
        this.issues = [
          {
            title: 'Temporary Issue',
            description: 'Demo data',
            category: 'General',
            status: 'In Progress'
          }
        ];
      }
    });
  }
}