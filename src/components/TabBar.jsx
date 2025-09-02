import {ButtonTab} from "./ButtonTab.jsx"
export function TabBar({ onTabChange }){
    return (
        <div className="TabBarContainer">
            <ButtonTab name={"DETAILS"} onClick={() => onTabChange("DETAILS")} />
            <ButtonTab name={"MENU"} onClick={() => onTabChange("MENU")} />
            <ButtonTab name={"REVIEWS"} onClick={() => onTabChange("REVIEWS")} />
        </div>
    )
}