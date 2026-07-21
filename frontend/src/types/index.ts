export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'developer' | 'qa';
  avatar: string | null;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  description: string | null;
  status: 'planning' | 'active' | 'on_hold' | 'completed';
  category: 'web' | 'mobile' | 'api' | 'devops' | 'desktop' | 'other';
  owner_id: number;
  owner_name: string;
  start_date: string | null;
  end_date: string | null;
  task_count: number;
  completed_tasks: number;
  members?: ProjectMember[];
  created_at: string;
}

export interface ProjectMember {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  role: 'lead' | 'member' | 'viewer';
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: 'todo' | 'in_progress' | 'in_review' | 'done';
  priority: 'critical' | 'high' | 'medium' | 'low';
  project_id: number;
  project_name: string;
  assignee_id: number | null;
  assignee_name: string | null;
  reporter_id: number;
  reporter_name: string;
  due_date: string | null;
  estimated_hours: number | null;
  actual_hours: number | null;
  parent_task_id: number | null;
  comments?: Comment[];
  attachments?: Attachment[];
  subtasks?: Task[];
  created_at: string;
}

export interface Comment {
  id: number;
  content: string;
  task_id: number;
  user_id: number;
  user_name: string;
  avatar: string | null;
  created_at: string;
}

export interface Attachment {
  id: number;
  filename: string;
  url: string;
  size: number | null;
  mimetype: string | null;
  uploaded_by: number;
  created_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  is_read: boolean;
  link: string | null;
  created_at: string;
}
