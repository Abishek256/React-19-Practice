export const StyledForm = ( {title} ) =>{
    return(
        <form className="contact-form">
            <h2> {title} </h2>
            <label htmlFor="username">Username:</label>
            <input type="text" id="username" className="form-input" />
            <br />
            <label htmlFor="email">EMail:</label>
            <input type="email" id="email" className="form-input" tabIndex= "1"  />
            <br />
            <button>Edit</button>
        </form>
    )
}