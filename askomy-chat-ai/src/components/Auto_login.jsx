import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verify_user } from '../api/api_link';
import Welcome from './welcome';


function Auto_login() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkToken() {
      try {
        const check_token = await verify_user();   //  await

        if (check_token?.user_verified === "True") {
          setUserName(check_token.user_name);
          navigate('/askomy_ai');                  //  inside useEffect
        } else {
          navigate('/Login');
        }
      } catch (err) {
        console.error(err);
        navigate('/Login');
      } finally {
        setLoading(false);
      }
    }

    checkToken();
  }, [navigate]);   // ✅ dependencies listed

  if (loading) return <h1>Loading...</h1>;

  // Only reaches here if navigation didn't happen for some reason
  return <h1>Loading...</h1>;
}

export default Auto_login;