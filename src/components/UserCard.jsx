import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <Link to={`/users/${user.id}`}>
        Подробнее
      </Link>
    </div>
  );
}

export default UserCard;
