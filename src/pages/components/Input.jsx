const Input = ({ labelText, inputType, name, holder, change }) => {
    return (
        <div className="input-form">
            <label style={{ display: 'block', margin: '5px 0 ' }} htmlFor={labelText}>{labelText}</label>
            <input style={{ width: '100%', padding: '5px 3px' }} type={inputType} id={name} placeholder={holder} onChange={(e) => change(e.target.value)} />
        </div>
    )
}
export default Input