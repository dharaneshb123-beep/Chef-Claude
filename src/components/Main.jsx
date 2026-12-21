import { useState } from "react"
import Recipe from "./ClaudeRecipe"
import IngredientsList from "./IngredientsList"
import { getRecipeFromMistral } from "./ai.js"


export default function Main(){
    const [ingredients, setIngredients] = useState([])


    const [recipe,setRecipe] = useState('')

    async function getRecipe(){
        const recipeMarkDown = await getRecipeFromMistral(ingredients)
        setRecipe(recipeMarkDown)
    }
    
    function submit(formData){
        let ingredient = formData.get("ingredient").trim()
        if (ingredient) {
            setIngredients(prev => [...prev, ingredient])
        }
    }

    return (
        <>
            <form action={submit}  className = "ingredient-form">
                <input type="text" name="ingredient" placeholder="e.g. oregano" />
                <button>Add Ingredient</button>
            </form>
            {
                ingredients.length===0 && <p className="no-ingredients">No ingredients added yet</p>
            }
            {
                ingredients.length>0 
                        && 
                <IngredientsList ingredients = {ingredients} getRecipe = {getRecipe} /> }
            {
                recipe!=="" && recipe!==false && <Recipe recipe = {recipe}/>
            }
            {
                recipe===false && <p className="no-recipe">No recipe generated yet</p>
            }
        </>
    )
}