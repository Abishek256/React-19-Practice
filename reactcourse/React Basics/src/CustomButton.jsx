export const CustomButton = ({text}) => {

    const handleClick = () => {
        alert(`Thanks for clicking ${text}`);
    }

    return <button onClick = {handleClick}> {text} </button>
}