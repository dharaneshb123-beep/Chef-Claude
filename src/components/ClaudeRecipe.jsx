import ReactMarkDown from "react-markdown"
export default function Recipe({recipe}) {
    return (
        <section className="recipe">
            <h1>Recipe</h1>
            <p>Here is a recipe based on your ingredients:</p>
            <div className="recipe-content">
                <ReactMarkDown>{recipe}</ReactMarkDown>
            </div>
        </section>
    )
}
