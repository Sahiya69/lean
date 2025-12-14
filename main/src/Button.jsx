function Button(props){
    return(
        <button
        type={props.type || "button"}
        style={{
            backgroundColor: props.backgroundColor,
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            cursor: 'pointer',
        }}
        >
            {props.text}
        </button>
    )


}

export default Button