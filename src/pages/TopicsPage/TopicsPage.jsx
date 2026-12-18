import {useState, useEffect} from "react";
import './TopicsPage.css'
import {API_URL} from "../../api";
import Loading from "../../components/Loading/Loading.jsx";

function TopicsPage() {
    const [topics, setTopics] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch(`${API_URL}/topics`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Couldn't load topics");
                }
                return response.json()
            })
            .then((data) => {
                setTopics(data.topics)
                setLoading(false)
            })
            .catch((err) => {
                console.log(err)
                setLoading(false)
                setError(new Error("Couldn't load topics"))
            })
    }, [])


    if (loading) return <Loading />;
    if (error) return <p className="error" role="alert">{error.message}</p>

    return (
        <div className="topics-container">
            <h2>All Topics</h2>
            <ul className="topics-list">
                {topics.map((topic) => {
                    return (
                        <li className="topics-card" key={topic.slug}>
                            <span className="topic-name"> {topic.slug}</span>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default TopicsPage