export default function IngredientsList({ingredients , getRecipe }){
    const ingredientList = ingredients.map((ingredient, index)=>{
        return <li key={index}>{ingredient}</li>
    })
    return (
        <section>
                <div>
                    <h1 className="h1-tag">Ingredients on hand :</h1>
                    <ul className="ingredient-list">
                            {ingredientList}
                    </ul>
                </div>
                {
                ingredients.length>3 
                        &&    
                <div className="box">
                <div className="sub-box">
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients</p>
                </div>
                    <button className="get-recipe" onClick = {getRecipe}>Get a recipe</button>
                </div>
                }
            </section>
    )
}