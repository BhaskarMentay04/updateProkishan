import React, { useState, useEffect } from 'react';

const SchemesPage = () => {
    const [schemes, setSchemes] = useState([]);
    const [filteredSchemes, setFilteredSchemes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [stateFilter, setStateFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');
    const [hoveredCard, setHoveredCard] = useState(null);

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

    const styles = {
        page: {
            backgroundColor: '#f3f4f6',
            minHeight: '100vh',
            padding: '3rem 1rem',
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
        },
        header: {
            fontSize: '2.25rem',
            fontWeight: '800',
            textAlign: 'center',
            marginBottom: '2.5rem',
            color: '#1f2937',
        },
        filterBox: {
            marginBottom: '2.5rem',
            padding: '1.5rem',
            backgroundColor: '#ffffff',
            borderRadius: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
        input: {
            width: '100%',
            padding: '0.5rem 0.75rem',
            border: '1px solid #d1d5db',
            borderRadius: '0.375rem',
            transition: 'all 0.3s ease-in-out',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
        },
        card: {
            backgroundColor: '#ffffff',
            borderRadius: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            padding: '1.5rem',
            transition: 'box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out',
        },
        cardHover: {
            transform: 'translateY(-10px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
        cardTitle: {
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '0.75rem',
            color: '#047857',
        },
        cardDescription: {
            color: '#374151',
            marginBottom: '1rem',
            height: '6rem',
            overflowY: 'auto',
        },
        cardSubheading: {
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#1f2937',
        },
        cardText: {
            color: '#4b5563',
            fontSize: '0.875rem',
        },
        applyButton: {
            display: 'inline-block',
            backgroundColor: '#059669',
            color: '#ffffff',
            fontWeight: '600',
            padding: '0.5rem 1.25rem',
            borderRadius: '0.375rem',
            textDecoration: 'none',
            transition: 'background-color 0.3s ease-in-out',
        },
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.header}>Government Schemes for Farmers</h1>

                <div style={styles.filterBox}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <input
                            type="text"
                            placeholder="Search for schemes..."
                            style={styles.input}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                        <select
                            style={styles.input}
                            onChange={e => setStateFilter(e.target.value)}
                        >
                            <option value="">Filter by State</option>
                            {/* Add state options here */}
                        </select>
                        <select
                            style={styles.input}
                            onChange={e => setTypeFilter(e.target.value)}
                        >
                            <option value="">Filter by Type</option>
                            <option value="Income Support">Income Support</option>
                            <option value="Insurance">Insurance</option>
                            <option value="Technical Support">Technical Support</option>
                            <option value="Pension">Pension</option>
                            <option value="Credit">Credit</option>
                            <option value="Irrigation">Irrigation</option>
                            <option value="Organic Farming">Organic Farming</option>
                            <option value="Market Access">Market Access</option>
                        </select>
                    </div>
                </div>

                {filteredSchemes.length > 0 ? (
                    <div style={styles.grid}>
                        {filteredSchemes.map(scheme => (
                            <div 
                                key={scheme.id} 
                                style={hoveredCard === scheme.id ? {...styles.card, ...styles.cardHover} : styles.card}
                                onMouseEnter={() => setHoveredCard(scheme.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <h2 style={styles.cardTitle}>{scheme.title}</h2>
                                <p style={styles.cardDescription}>{scheme.description}</p>
                                <div className="mb-4">
                                    <h3 style={styles.cardSubheading}>Benefits</h3>
                                    <p style={styles.cardText}>{scheme.benefits}</p>
                                </div>
                                <div className="mb-6">
                                    <h3 style={styles.cardSubheading}>Required Documents</h3>
                                    <p style={styles.cardText}>{scheme.required_documents}</p>
                                </div>
                                <a
                                    href={scheme.application_link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={styles.applyButton}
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
