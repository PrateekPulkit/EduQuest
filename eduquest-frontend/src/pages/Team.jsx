import { useState, useEffect } from 'react';
import Card from '../components/common/Card';
import Spinner from '../components/common/Spinner';
import { getAllTeamMembers } from '../services/teamService';

const Team = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);

    const hardcodedTeam = [
        {
            id: "1",
            name: "Abhishek Das",
            role: "Lead Instructor",
            company: "EduQuest",
            bio: "Expert in Web Development with 10+ years of experience.",
            image: ""
        },
        {
            id: "2",
            name: "Michael Chen",
            role: "Senior Developer",
            company: "EduQuest",
            bio: "Specializes in Data Science and Machine Learning algorithms.",
            image: ""
        },
        {
            id: "3",
            name: "Emily Davis",
            role: "UX/UI Designer",
            company: "EduQuest",
            bio: "Passionate about creating intuitive and beautiful user interfaces.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        }
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getAllTeamMembers();
                // Use API data if available, otherwise use hardcoded data
                if (Array.isArray(data) && data.length > 0) {
                    setTeam(data);
                } else {
                    setTeam(hardcodedTeam);
                }
            } catch (error) {
                console.error('Error:', error);
                setTeam(hardcodedTeam);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="animate-fade-in">
            <section className="bg-gradient-to-br from-primary-50 to-white py-20">
                <div className="container-custom text-center">
                    <h1 className="font-serif font-black text-5xl text-primary-900 mb-6">Our Team</h1>
                    <p className="text-xl text-neutral-700 max-w-2xl mx-auto">
                        Meet the passionate educators and experts behind EduQuest
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container-custom">
                    {loading ? (
                        <Spinner />
                    ) : team.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {team.map((member) => (
                                <Card key={member.id} className="text-center">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg"
                                    />
                                    <h3 className="font-serif font-bold text-xl text-primary-900 mb-2">{member.name}</h3>
                                    <p className="text-neutral-600 mb-1 font-medium text-primary-600">{member.role}</p>
                                    <p className="text-sm text-neutral-500 font-semibold mb-4">{member.company}</p>
                                    <p className="text-sm text-neutral-500">{member.bio}</p>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-neutral-500">No team members available.</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Team;
