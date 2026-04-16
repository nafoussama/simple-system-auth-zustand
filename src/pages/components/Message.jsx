const Message = ({ message, type }) => {
    return (
        <p style={{ color: type === 'error' ? 'red' : 'green', textAlign: 'center' }}> {message} </p >
    )
}

export default Message