"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/servises/api.js";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    techStack: '',
    githubUrl: '',
    liveUrl: '',
    image: '',
    featured: false,
  });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    const fetchProjects = async () => {
      try {
        const { data } = await api.get("/projects");
        setProjects(Array.isArray(data) ? data : data?.projects ?? []);
      } catch (err) {
        setError("Failed to load projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [router]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects((p) => p.filter((proj) => proj._id !== id));
    } catch (err) {
      alert(err?.response?.data?.message || 'Delete failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/admin/login");
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdd((s) => !s)}
            className="px-3 py-1 border rounded"
          >
            {showAdd ? 'Close' : 'Add Project'}
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <p className="mb-4">Projects count: {projects.length}</p>

      {showAdd && (
        <div className="mb-6 border rounded p-4 bg-white">
          <h2 className="font-semibold mb-2">New Project</h2>
          <div className="grid gap-2">
            <input className="border p-2 rounded" placeholder="Title" value={newProject.title} onChange={(e)=>setNewProject({...newProject,title:e.target.value})} />
            <textarea className="border p-2 rounded" placeholder="Description" value={newProject.description} onChange={(e)=>setNewProject({...newProject,description:e.target.value})} />
            <input className="border p-2 rounded" placeholder="Tech stack (comma separated)" value={newProject.techStack} onChange={(e)=>setNewProject({...newProject,techStack:e.target.value})} />
            <input className="border p-2 rounded" placeholder="GitHub URL" value={newProject.githubUrl} onChange={(e)=>setNewProject({...newProject,githubUrl:e.target.value})} />
            <input className="border p-2 rounded" placeholder="Live URL" value={newProject.liveUrl} onChange={(e)=>setNewProject({...newProject,liveUrl:e.target.value})} />
            <input className="border p-2 rounded" placeholder="Image URL (optional)" value={newProject.image} onChange={(e)=>setNewProject({...newProject,image:e.target.value})} />
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={newProject.featured} onChange={(e)=>setNewProject({...newProject,featured:e.target.checked})} />
              Featured
            </label>
            <div className="flex gap-2">
              <button disabled={adding} onClick={async()=>{
                setAdding(true);
                try{
                  const payload = {
                    title: newProject.title,
                    description: newProject.description,
                    techStack: newProject.techStack.split(',').map(s=>s.trim()).filter(Boolean),
                    githubUrl: newProject.githubUrl,
                    liveUrl: newProject.liveUrl,
                    image: newProject.image,
                    featured: newProject.featured,
                  };
                  const { data } = await api.post('/projects', payload);
                  setProjects(p=>[data, ...p]);
                  setNewProject({title:'',description:'',techStack:'',githubUrl:'',liveUrl:'',image:'',featured:false});
                  setShowAdd(false);
                }catch(err){
                  alert(err?.response?.data?.message || 'Add failed');
                }finally{setAdding(false)}
              }} className="px-3 py-1 bg-green-600 text-white rounded">{adding? 'Adding...':'Add Project'}</button>
              <button onClick={()=>setShowAdd(false)} className="px-3 py-1 border rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {projects.map((project) => (
          <div key={project._id} className="border rounded p-4 flex justify-between">
            <div>
              <h2 className="font-semibold">{project.title}</h2>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => window.open(project.liveUrl || project.githubUrl, '_blank')}
                className="px-3 py-1 border rounded"
              >
                View
              </button>
              <button
                onClick={() => router.push(`/admin/projects/edit/${project._id}`)}
                className="px-3 py-1 bg-yellow-400 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(project._id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
