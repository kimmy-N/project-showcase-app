import { useState } from 'react';

function AddProjectForm({ onAddProject }) {
    // Using useState to keep track of what the user types in the input fields
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        // This stops the page from refreshing when I submit the form
        e.preventDefault();

        // I check if the fields are empty because we don't want blank projects
        if (!title.trim() || !description.trim()) {
            alert('Please fill in both title and description');
            return;
        }

        // sending the data back to the parent component (App.jsx)
        onAddProject({ title, description });

        // Clearing the form so it's ready for the next project
        setTitle('');
        setDescription('');
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Add Project</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                        placeholder="Enter project title"
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition resize-none"
                        placeholder="Enter project description"
                    />
                </div>

                <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-2 rounded-md transition duration-200 transform hover:scale-105 active:scale-95"
                >
                    Add
                </button>
            </form>
        </div>
    );
}

export default AddProjectForm;
