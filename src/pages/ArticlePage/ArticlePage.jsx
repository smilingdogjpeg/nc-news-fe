import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { formatDate } from "../../utils";
import './ArticlePage.css'
import '../../components/Comments/Comments.css'
import Voter from "../../components/Voter";
import AddComment from "../../components/Comments/AddComment";
import DeleteComment from "../../components/Comments/DeleteComment";
import { API_URL } from "../../api";
import Loading from "../../components/Loading/Loading";

function ArticlePage() {
    const { article_id } = useParams()
    const [article, setArticle] = useState(null)
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        setError(null)
        Promise.all([
            fetch(`${API_URL}/articles/${article_id}`).then((response) => {
                if (!response.ok) {
                throw new Error("Article not found");
                }
                return response.json();
            }),
            fetch(`${API_URL}/articles/${article_id}/comments`).then(response => response.json())
        ])
            .then(([dataArticle, dataComments]) => {
                setArticle(dataArticle.article)
                setComments(dataComments.comments)
                setLoading(false)
            })
            .catch((err) => {
                console.log(err)
                setError(err)
                setLoading(false)
            })
    }, [article_id])

    if (loading) return <Loading />;
    if (error) return <p className="error" role="alert">{error.message}</p>

    const formattedArticleDate = formatDate(article.created_at)


    return (
        <>
            <div className="article-container">
                <h1>{article.title}</h1>
                <h2>in: {article.topic} <br />
                    {article.author} | {formattedArticleDate} <br />

                </h2>
                <img
                    className="article-img"
                    src={article.article_img_url}
                    alt={article.title}
                /><br />
                <span className="article-body">{article.body}</span> <br />
                <Voter id={article.article_id} type="articles" votes={article.votes} />
            </div>
            <div className="comment-container">
                <h3>Comments: {comments.length}</h3>
                <AddComment article_id={article_id} setComments={setComments} comments={comments} />
                <ul className="comment-list">
                    {comments.map((comment) => {
                        const formattedCommentDate = formatDate(comment.created_at)
                        return (
                            <li className="comment-card" key={(comment.comment_id)}>
                                <span className="comment-date">[{formattedCommentDate}] </span> <br />
                                <span className="comment-author">{comment.author} said: </span>
                                <span className="comment-body">{comment.body}</span><br />
                                <Voter id={comment.comment_id} type="comments" votes={comment.votes} />
                                <DeleteComment comment={comment} setComments={setComments} />
                            </li>
                        )
                    })}
                </ul>
            </div>
        </>
    );


}

export default ArticlePage