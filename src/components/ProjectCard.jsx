function ProjectCard({ project, onDelete }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition duration-200 flex items-start gap-4 group">
            {/* Checkbox for deletion */}
            <button
                onClick={() => onDelete(project.id)}
                className="mt-1 w-6 h-6 border-2 border-gray-400 rounded flex items-center justify-center hover:border-red-500 hover:bg-red-50 transition group-hover:scale-110"
                aria-label="Delete project"
            >
                <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
            </button>

            {/* Project content */}
            <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {project.title}
                </h3>
                <p className="text-gray-600 text-sm">
                    {project.description}
                </p>
            </div>
        </div>
    );
}

export default ProjectCard;
