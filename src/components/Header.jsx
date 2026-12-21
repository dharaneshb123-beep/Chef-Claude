import logo from "../assets/chef-claude-icon.png"

export default function Header(){
    return (
        <header className="navBar">
            <img src={ logo } alt="logo" />
            <span>Chef Claude</span>
        </header>
    )
}