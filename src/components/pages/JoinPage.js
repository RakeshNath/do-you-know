import { Link } from 'react-router-dom';
import JoinGameForm from '../forms/JoinGameForm';
import content from '../../constants/content.json';

const { joinPage } = content;

function JoinPage() {
  return (
    <section className="page page-login">
      <section className="login-card">
        <h2>{joinPage.title}</h2>
        <p className="login-copy">{joinPage.copy}</p>

        <JoinGameForm />

        <p className="login-footer">
          {joinPage.footerPrefix} <Link to="/host">{joinPage.footerLink}</Link>
        </p>
      </section>
    </section>
  );
}

export default JoinPage;