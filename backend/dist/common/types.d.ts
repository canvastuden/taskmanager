import { Request } from 'express';
export interface User {
    id: number;
    email: string;
    password: string;
    name: string;
    role: 'admin' | 'manager' | 'developer' | 'qa';
    avatar: string | null;
    created_at: Date;
    updated_at: Date;
}
export interface Project {
    id: number;
    name: string;
    description: string | null;
    status: 'planning' | 'active' | 'on_hold' | 'completed';
    category: 'web' | 'mobile' | 'api' | 'devops' | 'desktop' | 'other';
    owner_id: number;
    start_date: string | null;
    end_date: string | null;
    created_at: Date;
    updated_at: Date;
}
export interface Task {
    id: number;
    title: string;
    description: string | null;
    status: 'todo' | 'in_progress' | 'in_review' | 'done';
    priority: 'critical' | 'high' | 'medium' | 'low';
    project_id: number;
    assignee_id: number | null;
    reporter_id: number;
    due_date: string | null;
    estimated_hours: number | null;
    actual_hours: number | null;
    parent_task_id: number | null;
    created_at: Date;
    updated_at: Date;
}
export interface Comment {
    id: number;
    content: string;
    task_id: number;
    user_id: number;
    created_at: Date;
    updated_at: Date;
}
export interface Attachment {
    id: number;
    filename: string;
    url: string;
    public_id: string | null;
    size: number | null;
    mimetype: string | null;
    task_id: number;
    uploaded_by: number;
    created_at: Date;
}
export interface Sprint {
    id: number;
    name: string;
    goal: string | null;
    start_date: string;
    end_date: string;
    project_id: number;
    status: 'planning' | 'active' | 'completed';
    created_at: Date;
    updated_at: Date;
}
export interface Notification {
    id: number;
    user_id: number;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success' | 'error';
    is_read: boolean;
    link: string | null;
    created_at: Date;
}
export interface ActivityLog {
    id: number;
    action: string;
    entity_type: string;
    entity_id: number;
    user_id: number | null;
    details: any;
    created_at: Date;
}
export interface AuthRequest extends Request {
    user?: {
        id: number;
        email: string;
        role: string;
    };
}
//# sourceMappingURL=types.d.ts.map