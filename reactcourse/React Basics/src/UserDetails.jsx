export const UserDetails = ( {name , isOnline, role} ) =>{
    let roleBadge = null;
    if (role === "admin"){
        roleBadge = <span> Admin</span>;
    }else if(role ==="moderator" ){
        roleBadge = <span> Moderator</span>;
    }else if(role ==="VIP"){
        roleBadge = <span> VIP </span>;
    }
        
    return(
        <div>
            <h3> {name} </h3>
            {roleBadge}
            <br />
            <span> {isOnline ? "Online" : "Offline"} </span>
            <p> {isOnline ? "Available for chat" : "Not available"} </p>
            {
                isOnline ? (
                    <button>Send Message</button>
                ) : (
                    <small>Check back later</small>
                )
            }

        </div>
    )
}