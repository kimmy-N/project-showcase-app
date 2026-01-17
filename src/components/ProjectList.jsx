import ProjectCard from './ProjectCard';

function ProjectList({ projects, onDeleteProject }) {
    // Show a message if no projects match the search
    if (projects.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No projects found. Add your first project above!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    onDelete={onDeleteProject}
                />
            ))}
        </div>
    );
}

export default ProjectList;
