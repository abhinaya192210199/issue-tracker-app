import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issue-form.html'
})
export class IssueFormComponent {

  issue = {
    title: '',
    description: '',
    category: '',
    status: 'Pending'
  };

  constructor(private api: ApiService) {}

  submit() {
    this.api.addIssue(this.issue).subscribe(() => {
      alert("Issue Submitted!");
    });
  }
}