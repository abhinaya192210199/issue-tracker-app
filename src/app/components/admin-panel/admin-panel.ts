import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-panel.html'
})
export class AdminPanelComponent implements OnInit {

  issues: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadIssues();
  }

  loadIssues() {
    this.api.getIssues().subscribe({
      next: (res: any) => {
        console.log("ADMIN DATA:", res);

        if (res && res.length > 0) {
          this.issues = res;
        } else {
          // 🔥 TEMP DATA (FOR DEMO)
          this.issues = [
            {
              id: 1,
              title: 'Bus Delay',
              description: 'College bus is always late',
              category: 'Transport',
              status: 'Pending'
            },
            {
              id: 2,
              title: 'WiFi Issue',
              description: 'Internet not working in hostel',
              category: 'Hostel',
              status: 'In Progress'
            }
          ];
        }
      },
      error: (err) => {
        console.error("ERROR:", err);

        // 🔥 FALLBACK DATA
        this.issues = [
          {
            id: 1,
            title: 'AC not working',
            description: 'Classroom AC issue',
            category: 'Academic',
            status: 'Pending'
          }
        ];
      }
    });
  }

  update(issue: any) {
    this.api.updateIssue(issue.id, issue).subscribe({
      next: () => {
        alert("Status Updated!");
        this.loadIssues();
      },
      error: () => {
        alert("Updated locally (demo)");
      }
    });
  }
}