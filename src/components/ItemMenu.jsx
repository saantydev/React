export function ItemMenu({name="berni", description="1234", image}){
    return (
        <div className="item-menu">
            <img src= {String(image)} alt={name} />
            <div>
                <h1>{name}</h1>
                <span>{description}</span>
            </div>
        </div>
    )
}