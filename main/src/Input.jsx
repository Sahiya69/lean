function FormInput({label , type , value , onChange}){
    return(
        <div style={{ marginBottom:'20px'}}>
            <label
            style={{
                display:'block',
                textAlign:'left',
                fontWeight:"bold"
            }}>{label}</label>

            <input
            type={type}
            value={value}
            onChange={onChange}
            style={{
                width: '100%',
                padding: '10px',
                fontSize: '16px',
                border: '2px solid #ddd',
                borderRadius: '5px'
            }}>
            </input>

        </div>
    )


}

export default FormInput