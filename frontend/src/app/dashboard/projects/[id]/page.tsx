'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Project, Task, User } from '@/types';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { HiOutlineArrowLeft, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);

  useEffect(() => {
    loadData();
  }, [params.id]);

  const loadData = async () => {
    try {
      const projectId = parseInt(params.id as string);
      const [projectData, tasksData, usersData] = await Promise.all([
        api.getProject(projectId),
        api.getTasks({ projectId }),
        api.getUsers(),
      ]);
      setProject(projectData);
      setTasks(tasksData);
      setUsers(usersData);
    } catch (error) {
      toast.error('Failed to load project');
      router.push('/dashboard/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (userId: number) => {
    try {
      await api.addProjectMember(parseInt(params.id as string), userId, 'member');
      toast.success('Member added');
      setShowAddMember(false);
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to add member');
    }
  };

  const handleRemoveMember = async (userId: number) => {
    if (!confirm('Remove this member?')) return;
    try {
      await api.removeProjectMember(parseInt(params.id as string), userId);
      toast.success('Member removed');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove member');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const tasksByStatus = {
    todo: tasks.filter(t => t.status === 'todo'),
    in_progress: tasks.filter(t => t.status === 'in_progress'),
    in_review: tasks.filter(t => t.status === 'in_review'),
    done: tasks.filter(t => t.status === 'done'),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/projects" className="p-2 hover:bg-gray-100 rounded-lg">
          <HiOutlineArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-gray-600">{project.description}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${
          project.status === 'active' ? 'bg-green-100 text-green-700' :
          project.status === 'planning' ? 'bg-blue-100 text-blue-700' :
          project.status === 'completed' ? 'bg-gray-100 text-gray-700' :
          'bg-yellow-100 text-yellow-700'
        }`}>
          {project.status.replace('_', ' ')}
        </span>
      </div>

      {/* Project Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Category</h3>
          <p className="text-lg font-semibold text-gray-900 capitalize">{project.category}</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Tasks</h3>
          <p className="text-lg font-semibold text-gray-900">
            {tasks.filter(t => t.status === 'done').length}/{tasks.length} completed
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Team</h3>
          <p className="text-lg font-semibold text-gray-900">
            {project.members?.length || 0} members
          </p>
        </div>
      </div>

      {/* Team Members */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Team Members</h2>
          <button onClick={() => setShowAddMember(true)} className="btn-secondary text-sm">
            <HiOutlinePlus className="h-4 w-4 inline mr-1" />
            Add Member
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.members?.map((member) => (
            <div key={member.id} className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-700 text-sm font-medium">{member.name.charAt(0)}</span>
              </div>
              <span className="text-sm font-medium text-gray-700">{member.name}</span>
              {member.role !== 'lead' && (
                <button 
                  onClick={() => handleRemoveMember(member.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <HiOutlineTrash className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Task Board */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Task Board</h2>
          <Link href={`/dashboard/tasks?projectId=${project.id}`} className="btn-primary text-sm">
            View All Tasks
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {(['todo', 'in_progress', 'in_review', 'done'] as const).map((status) => (
            <div key={status} className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-3 capitalize">
                {status.replace('_', ' ')} ({tasksByStatus[status].length})
              </h3>
              <div className="space-y-3">
                {tasksByStatus[status].slice(0, 5).map((task) => (
                  <Link 
                    key={task.id} 
                    href={`/dashboard/tasks`}
                    className="block bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <p className="font-medium text-gray-900 text-sm">{task.title}</p>
                    <div className="flex items-center mt-2">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        task.priority === 'critical' ? 'bg-red-100 text-red-700' :
                        task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowAddMember(false)} />
            <div className="inline-block overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:w-full sm:max-w-md sm:align-middle">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Team Member</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {users.filter(u => !project.members?.some(m => m.id === u.id)).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-medium">{user.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <button onClick={() => handleAddMember(user.id)} className="btn-primary text-sm">
                        Add
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <button onClick={() => setShowAddMember(false)} className="btn-secondary w-full">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
