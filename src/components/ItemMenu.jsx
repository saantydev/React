export function ItemMenu({name="berni", description="1234", image}){
    return (
        <div>
            <img src={image}></img>
            <h1>{name}</h1>
            <span>{description}</span>
        </div>
    )
}