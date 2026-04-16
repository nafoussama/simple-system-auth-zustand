
const Button = ({ buttonType, buttonName, handle }) => {
    return (
        <button style={{ marginTop: '10px', padding: '5px 10px', width: '30%' }} type={buttonType} onClick={handle}> {buttonName} </button>
    )
}

export default Button