import { useState } from 'react';
import Header from './components/Header';
import AddProjectForm from './components/AddProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';

function App() {
  // I created a state to hold my list of projects.
  // Each project is an object with an id, title, and description.
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ]);

  // I also made a state for the search bar so I can filter projects.
  const [searchQuery, setSearchQuery] = useState('');

  // This function adds a new project to the list.
  // I use the spread operator (...) to keep the old projects and add the new one.
  const handleAddProject = (newProject) => {
    const projectWithId = {
      id: Date.now(), // I'm using the current time as a unique ID.
      ...newProject,
    };
    setProjects([...projects, projectWithId]);
  };

  // This function deletes a project.
  // I filter the list to keep only the projects that DO NOT match the id we want to delete.
  const handleDeleteProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  // This updates the search text whenever the user types in the search bar.
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  // Here I'm filtering the projects efficiently.
  // It checks if the title OR description contains the search text (I made everything lowercase to make it easier).
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AddProjectForm onAddProject={handleAddProject} />
        <SearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />
        <ProjectList projects={filteredProjects} onDeleteProject={handleDeleteProject} />
      </main>
    </div>
  );
}

export default App;
