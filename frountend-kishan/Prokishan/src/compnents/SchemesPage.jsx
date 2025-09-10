import React, { useState, useEffect } from 'react';

const SchemesPage = () => {
    const [schemes, setSchemes] = useState([]);
    const [filteredSchemes, setFilteredSchemes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [stateFilter, setStateFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/schemes/')
            .then(response => response.json())
            .then(data => {
                setSchemes(data);
                setFilteredSchemes(data);
            })
            .catch(error => console.error('Error fetching schemes:', error));
    }, []);

    useEffect(() => {
        let filtered = schemes;

        if (searchTerm) {
            filtered = filtered.filter(scheme =>
                scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                scheme.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (stateFilter) {
            filtered = filtered.filter(scheme => scheme.state === stateFilter);
        }

        if (typeFilter) {
            filtered = filtered.filter(scheme => scheme.type_of_support === typeFilter);
        }

        setFilteredSchemes(filtered);
    }, [searchTerm, stateFilter, typeFilter, schemes]);

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Government Schemes for Farmers</h1>

                <div className="mb-10 p-6 bg-white rounded-lg shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <input
                            type="text"
                            placeholder="Search for schemes..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-300"
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                        <select
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-300"
                            onChange={e => setStateFilter(e.target.value)}
                        >
                            <option value="">Filter by State</option>
                            {/* Add state options here */}
                        </select>
                        <select
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-300"
                            onChange={e => setTypeFilter(e.target.value)}
                        >
                            <option value="">Filter by Type</option>
                            <option value="Income Support">Income Support</option>
                            <option value="Insurance">Insurance</option>
                            <option value="Technical Support">Technical Support</option>
                        </select>
                    </div>
                </div>

                {filteredSchemes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredSchemes.map(scheme => (
                            <div key={scheme.id} className="bg-white rounded-xl shadow-lg p-8 transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-2xl border border-gray-200">
                                <h2 className="text-2xl font-bold mb-4 text-green-700">{scheme.title}</h2>
                                <p className="text-gray-600 mb-6">{scheme.description}</p>
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Benefits</h3>
                                    <p className="text-gray-600">{scheme.benefits}</p>
                                </div>
                                <a
                                    href={scheme.application_link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 shadow-md"
                                >
                                    Apply Now
                                </a>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500">No schemes found. Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SchemesPage;
