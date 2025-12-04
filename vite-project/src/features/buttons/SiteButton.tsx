import ButtonTypes from "./types/buttonTypes.ts"

export default function sideButton({buttonType, text} : {buttonType:ButtonTypes, text:string})
{
    const extraClass = buttonType == ButtonTypes.Red ? 'button-red'
    : buttonType == ButtonTypes.White ? 'button-white' : "";

    return <div className={"site-button" + extraClass}>
        {text}
    </div>
}