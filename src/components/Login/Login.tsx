import { useState } from 'react';
import { login } from '../../services/api.ts';

const Login = () => {

    const [ form, setForm ] = useState({
        email: '',
        password: '',
    });

    const handleChange = (event: { target: { name: any; value: any; }; }) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async(event: { preventDefault: () => void; }) => {
        event.preventDefault();

        const result = await login(form);

        console.log(result);
    };

    return(

        <form onSubmit={handleSubmit}>

            <h2>Авторизація</h2>

            <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
            />

            <input
                type="password"
                name="password"
                placeholder="Пароль"
                onChange={handleChange}
                required
            />

            <button>

                Увійти

            </button>

        </form>

    );

};

export default Login;