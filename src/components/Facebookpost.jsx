
export function FacebookPost(props) {
      return(
    <div className="background">
      <div className="facebook-post">
        <div className="header">
          <img className="profile-photo" src="" alt="" />
          <h2 className="username">{props.userName}</h2>
          <h5>10 hrs</h5>
          <p>{props.description}</p>
        </div>

        <div className="post-img">
          <img className="post-image" src={props.image} alt="" />
        </div>
        <div className="footer">
          <h3>like</h3>
          <h3>comment</h3>
          <h3>share</h3>
        </div>
      </div>
    </div>
  );
}


