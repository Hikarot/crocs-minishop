import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Blog } from '../../models/blog.model';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class BlogComponent implements OnInit {
  private blogService = inject(BlogService);

  blogs = signal<Blog[]>([]);
  isLoading = signal<boolean>(true);
  selectedBlog = signal<Blog | null>(null);

  ngOnInit() {
    this.loadBlogs();
  }

  loadBlogs() {
    this.isLoading.set(true);
    this.blogService.getBlogs().subscribe(data => {
      this.blogs.set(data);
      this.isLoading.set(false);
    });
  }

  readArticle(blog: Blog) {
    this.selectedBlog.set(blog);
  }

  closeModal() {
    this.selectedBlog.set(null);
  }
}
